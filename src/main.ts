import { AsyncLocalStorage } from 'node:async_hooks';

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { Actor, log } from 'apify';
import cors from 'cors';
import express, { type Request, type Response } from 'express';
import { z } from 'zod';

const SERVER_VERSION = '1.0.2';

/** Apify sets this on each standby request. Multi-tenant charging requires it. */
const requestIds = new AsyncLocalStorage<string | undefined>();

await Actor.init();

const standby = Actor.getEnv().metaOrigin === 'STANDBY';

const UA = 'Mozilla/5.0 (compatible; research-papers-mcp/1.0; +https://apify.com/capable_coach)';

async function getText(url: string): Promise<string> {
    const res = await fetch(url, {
        headers: { 'user-agent': UA },
        signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${new URL(url).host}`);
    return res.text();
}

// ---------- tiny XML helpers (no extra dependency) ----------

const decode = (s: string) =>
    s
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(Number(d)))
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();

const blocks = (xml: string, tag: string) => [...xml.matchAll(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`, 'g'))].map((m) => m[0]);
const first = (xml: string, tag: string) => {
    const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
    return m ? decode(m[1]) : null;
};

/** Year/Month/Day or MedlineDate from a PubDate or ArticleDate block. Numeric months become ISO dates. */
function pubDateText(block: string): string | null {
    if (!block) return null;
    const year = first(block, 'Year');
    const month = first(block, 'Month');
    const day = first(block, 'Day');
    if (year && month && /^\d+$/.test(month)) {
        const mm = month.padStart(2, '0');
        if (day && /^\d+$/.test(day)) return `${year}-${mm}-${day.padStart(2, '0')}`;
        return `${year}-${mm}`;
    }
    const parts = [year, month, day].filter(Boolean);
    return parts.join(' ') || first(block, 'MedlineDate');
}

// ---------- PubMed (NCBI E-utilities) ----------

const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';

interface Paper {
    source: 'pubmed' | 'arxiv';
    id: string;
    title: string | null;
    abstract: string | null;
    authors: string[];
    journal: string | null;
    published: string | null;
    doi: string | null;
    /** Journal issue date when it differs from `published` (often a later print issue). */
    journalDate?: string | null;
    meshTerms?: string[];
    categories?: string[];
    url: string;
    pdfUrl?: string | null;
}

async function searchPubmed(q: { query: string; maxResults: number; sort: 'relevance' | 'date'; fromDate?: string; toDate?: string }): Promise<{ total: number; papers: Paper[] }> {
    const p = new URLSearchParams({ db: 'pubmed', term: q.query, retmode: 'json', retmax: String(q.maxResults), sort: q.sort === 'date' ? 'pub_date' : 'relevance', tool: 'apify-research-mcp' });
    if (q.fromDate || q.toDate) {
        p.set('datetype', 'pdat');
        p.set('mindate', (q.fromDate ?? '1800-01-01').replace(/-/g, '/'));
        p.set('maxdate', (q.toDate ?? '3000-01-01').replace(/-/g, '/'));
    }
    const search = JSON.parse(await getText(`${EUTILS}/esearch.fcgi?${p}`)) as { esearchresult: { count: string; idlist: string[] } };
    const ids = search.esearchresult.idlist;
    if (ids.length === 0) return { total: Number(search.esearchresult.count), papers: [] };
    const xml = await getText(`${EUTILS}/efetch.fcgi?db=pubmed&retmode=xml&tool=apify-research-mcp&id=${ids.join(',')}`);
    const papers = blocks(xml, 'PubmedArticle').map((a): Paper => {
        const pmid = first(a, 'PMID') ?? '';
        const abstractParts = blocks(a, 'AbstractText').map((b) => {
            const label = b.match(/Label="([^"]+)"/)?.[1];
            return (label ? `${label}: ` : '') + decode(b);
        });
        const authors = blocks(a, 'Author').map((b) => [first(b, 'ForeName'), first(b, 'LastName')].filter(Boolean).join(' ') || first(b, 'CollectiveName') || '').filter(Boolean);
        const doi = a.match(/<ArticleId IdType="doi">([^<]+)<\/ArticleId>/)?.[1] ?? a.match(/<ELocationID EIdType="doi"[^>]*>([^<]+)</)?.[1] ?? null;
        const journalDate = pubDateText(a.match(/<PubDate>([\s\S]*?)<\/PubDate>/)?.[1] ?? '');
        const epub = pubDateText(a.match(/<ArticleDate DateType="Electronic">([\s\S]*?)<\/ArticleDate>/)?.[1] ?? '');
        // pdat filtering follows the electronic date when PubMed has one. The journal
        // PubDate is often a later print issue (sometimes the next year).
        const published = epub ?? journalDate;
        return {
            source: 'pubmed',
            id: pmid,
            title: first(a, 'ArticleTitle'),
            abstract: abstractParts.length ? abstractParts.join('\n') : null,
            authors,
            journal: first(a, 'Title'),
            published,
            journalDate: journalDate && journalDate !== published ? journalDate : null,
            doi,
            meshTerms: blocks(a, 'DescriptorName').map(decode),
            url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
        };
    });
    return { total: Number(search.esearchresult.count), papers };
}

// ---------- arXiv ----------

async function searchArxiv(q: { query: string; maxResults: number; sort: 'relevance' | 'date' }): Promise<{ total: number; papers: Paper[] }> {
    const p = new URLSearchParams({
        search_query: /:/.test(q.query) ? q.query : `all:${q.query}`,
        start: '0',
        max_results: String(q.maxResults),
        sortBy: q.sort === 'date' ? 'submittedDate' : 'relevance',
        sortOrder: 'descending',
    });
    const xml = await getText(`https://export.arxiv.org/api/query?${p}`);
    const total = Number(first(xml, 'opensearch:totalResults') ?? 0);
    const papers = blocks(xml, 'entry').map((e): Paper => {
        const absUrl = first(e, 'id') ?? '';
        return {
            source: 'arxiv',
            id: absUrl.replace(/^https?:\/\/arxiv\.org\/abs\//, ''),
            title: first(e, 'title'),
            abstract: first(e, 'summary'),
            authors: blocks(e, 'author').map((b) => first(b, 'name') ?? '').filter(Boolean),
            journal: first(e, 'arxiv:journal_ref'),
            published: first(e, 'published'),
            doi: first(e, 'arxiv:doi'),
            categories: [...e.matchAll(/<category[^>]*term="([^"]+)"/g)].map((m) => m[1]),
            url: absUrl,
            pdfUrl: e.match(/<link[^>]*title="pdf"[^>]*href="([^"]+)"/)?.[1] ?? e.match(/<link[^>]*href="([^"]+)"[^>]*title="pdf"/)?.[1] ?? null,
        };
    });
    return { total, papers };
}

// ---------- ClinicalTrials.gov v2 ----------

interface Trial {
    nctId: string;
    title: string | null;
    status: string | null;
    phases: string[];
    conditions: string[];
    interventions: string[];
    sponsor: string | null;
    enrollment: number | null;
    startDate: string | null;
    completionDate: string | null;
    locations: string[];
    briefSummary: string | null;
    url: string;
}

async function searchTrials(q: { query?: string; condition?: string; intervention?: string; status?: string[]; maxResults: number }): Promise<{ total: number | null; trials: Trial[] }> {
    const p = new URLSearchParams({ pageSize: String(q.maxResults), format: 'json', countTotal: 'true' });
    if (q.query) p.set('query.term', q.query);
    if (q.condition) p.set('query.cond', q.condition);
    if (q.intervention) p.set('query.intr', q.intervention);
    if (q.status?.length) p.set('filter.overallStatus', q.status.join(','));
    const data = JSON.parse(await getText(`https://clinicaltrials.gov/api/v2/studies?${p}`)) as { totalCount?: number; studies: any[] };
    const trials = (data.studies ?? []).map((s): Trial => {
        const ps = s.protocolSection ?? {};
        const nctId = ps.identificationModule?.nctId ?? '';
        return {
            nctId,
            title: ps.identificationModule?.officialTitle ?? ps.identificationModule?.briefTitle ?? null,
            status: ps.statusModule?.overallStatus ?? null,
            phases: ps.designModule?.phases ?? [],
            conditions: ps.conditionsModule?.conditions ?? [],
            interventions: (ps.armsInterventionsModule?.interventions ?? []).map((i: any) => `${i.type ?? ''}: ${i.name ?? ''}`.trim()),
            sponsor: ps.sponsorCollaboratorsModule?.leadSponsor?.name ?? null,
            enrollment: ps.designModule?.enrollmentInfo?.count ?? null,
            startDate: ps.statusModule?.startDateStruct?.date ?? null,
            completionDate: ps.statusModule?.completionDateStruct?.date ?? null,
            locations: (ps.contactsLocationsModule?.locations ?? []).slice(0, 10).map((l: any) => [l.facility, l.city, l.country].filter(Boolean).join(', ')),
            briefSummary: ps.descriptionModule?.briefSummary ?? null,
            url: `https://clinicaltrials.gov/study/${nctId}`,
        };
    });
    return { total: data.totalCount ?? null, trials };
}

// ---------- Self-test (normal run with input {"selfTest": "query"}) ----------

function singleHeader(value: string | string[] | undefined): string | undefined {
    const raw = Array.isArray(value) ? value[0] : value;
    const trimmed = raw?.trim();
    return trimmed || undefined;
}

// Standby runs must bind / and /mcp immediately. Running the dataset self-test instead exits
// before the HTTP server listens, so readiness times out and /mcp never responds.
if (!standby) {
    const selfTestInput = await Actor.getInput<{ selfTest?: string }>();
    const selfTestQuery = selfTestInput?.selfTest?.trim();
    if (selfTestQuery) {
        const pm = await searchPubmed({ query: selfTestQuery, maxResults: 2, sort: 'relevance' });
        await Actor.pushData({ tool: 'search_pubmed', total: pm.total, sample: pm.papers });
        const ax = await searchArxiv({ query: selfTestQuery, maxResults: 2, sort: 'relevance' });
        await Actor.pushData({ tool: 'search_arxiv', total: ax.total, sample: ax.papers });
        const ct = await searchTrials({ query: selfTestQuery, maxResults: 2 });
        await Actor.pushData({ tool: 'search_clinical_trials', total: ct.total, sample: ct.trials });
        await Actor.exit();
    }
} else {
    log.info('Standby mode: skipping input self-test and starting the MCP HTTP server.');
}

// ---------- MCP server ----------

const PAPER_EVENT = 'paper';
const TRIAL_EVENT = 'clinical-trial';

const reply = (obj: Record<string, unknown>) => ({ content: [{ type: 'text' as const, text: JSON.stringify(obj) }], structuredContent: obj });

/**
 * Bill `count` events, then return how many results the caller is allowed to see.
 * Outside pay-per-event mode the SDK accepts the call and reports `chargedCount: 0`
 * without billing, so the full result set is returned. In pay-per-event mode a
 * `count` charge can be only partly filled; never return more items than were charged.
 */
async function bill(eventName: string, count: number): Promise<number> {
    if (count <= 0) return 0;
    const requestId = requestIds.getStore();
    const result = await Actor.charge({ eventName, count, ...(requestId ? { requestId } : {}) });
    if (!Actor.getChargingManager().getPricingInfo().isPayPerEvent) return count;
    return result.chargedCount;
}

function limited<T>(items: T[], paid: number, key: string, total: number | null): Record<string, unknown> {
    const returned = items.slice(0, Math.max(0, paid));
    const body: Record<string, unknown> = { totalMatches: total, returned: returned.length, [key]: returned };
    if (returned.length < items.length) {
        body.notice = 'The pay-per-event budget covered fewer results than the search found, so only charged results are included.';
    }
    return body;
}

function getServer() {
    const server = new McpServer({ name: 'research-papers-mcp', version: SERVER_VERSION });

    server.registerTool(
        'search_pubmed',
        {
            title: 'Search PubMed papers',
            description:
                'Searches PubMed (biomedical and life-science literature) and returns papers with PMID, title, full abstract, authors, journal, publication date, DOI and MeSH terms. ' +
                'Supports full PubMed query syntax (e.g. "GLP-1[tiab] AND obesity[mh]") and a publication date range. Billing: one "paper" event per paper returned.',
            inputSchema: {
                query: z.string().min(1).describe('PubMed search query, e.g. "semaglutide cardiovascular outcomes".'),
                maxResults: z.number().int().min(1).max(50).optional().describe('Number of papers to return (default 10, max 50).'),
                sort: z.enum(['relevance', 'date']).optional().describe('Sort by relevance (default) or newest first.'),
                fromDate: z.string().optional().describe('Earliest publication date, YYYY-MM-DD.'),
                toDate: z.string().optional().describe('Latest publication date, YYYY-MM-DD.'),
            },
        },
        async ({ query, maxResults, sort, fromDate, toDate }) => {
            const r = await searchPubmed({ query, maxResults: maxResults ?? 10, sort: sort ?? 'relevance', fromDate, toDate });
            const paid = await bill(PAPER_EVENT, r.papers.length);
            return reply(limited(r.papers, paid, 'papers', r.total));
        },
    );

    server.registerTool(
        'search_arxiv',
        {
            title: 'Search arXiv preprints',
            description:
                'Searches arXiv (physics, computer science, AI/ML, math, quantitative biology, statistics, economics) and returns preprints with arXiv id, title, abstract, authors, categories, publication date, DOI and PDF link. ' +
                'Accepts plain keywords or arXiv query syntax (e.g. "cat:cs.CL AND ti:retrieval"). Billing: one "paper" event per paper returned.',
            inputSchema: {
                query: z.string().min(1).describe('Keywords or arXiv query, e.g. "retrieval augmented generation evaluation".'),
                maxResults: z.number().int().min(1).max(50).optional().describe('Number of preprints to return (default 10, max 50).'),
                sort: z.enum(['relevance', 'date']).optional().describe('Sort by relevance (default) or newest first.'),
            },
        },
        async ({ query, maxResults, sort }) => {
            const r = await searchArxiv({ query, maxResults: maxResults ?? 10, sort: sort ?? 'relevance' });
            const paid = await bill(PAPER_EVENT, r.papers.length);
            return reply(limited(r.papers, paid, 'papers', r.total));
        },
    );

    server.registerTool(
        'search_clinical_trials',
        {
            title: 'Search ClinicalTrials.gov',
            description:
                'Searches ClinicalTrials.gov and returns studies with NCT id, title, overall status, phases, conditions, interventions, lead sponsor, enrollment, start and completion dates, up to 10 locations and a brief summary. ' +
                'Filter by free text, condition, intervention and recruitment status. Billing: one "clinical-trial" event per study returned.',
            inputSchema: {
                query: z.string().optional().describe('Free-text search, e.g. "tirzepatide".'),
                condition: z.string().optional().describe('Condition or disease, e.g. "type 2 diabetes".'),
                intervention: z.string().optional().describe('Drug, device or procedure, e.g. "semaglutide".'),
                status: z
                    .array(z.enum(['RECRUITING', 'NOT_YET_RECRUITING', 'ACTIVE_NOT_RECRUITING', 'COMPLETED', 'TERMINATED', 'WITHDRAWN', 'SUSPENDED', 'ENROLLING_BY_INVITATION', 'UNKNOWN']))
                    .optional()
                    .describe('Only keep studies with these overall statuses.'),
                maxResults: z.number().int().min(1).max(50).optional().describe('Number of studies to return (default 10, max 50).'),
            },
        },
        async ({ query, condition, intervention, status, maxResults }) => {
            if (!query && !condition && !intervention) {
                return {
                    isError: true,
                    content: [{ type: 'text' as const, text: 'Give at least one of query, condition or intervention.' }],
                };
            }
            const r = await searchTrials({ query, condition, intervention, status, maxResults: maxResults ?? 10 });
            const paid = await bill(TRIAL_EVENT, r.trials.length);
            return reply(limited(r.trials, paid, 'trials', r.total));
        },
    );

    return server;
}

// ---------- HTTP (Apify Standby) ----------

const app = express();
app.use(express.json());
app.use(cors({ origin: '*', exposedHeaders: ['Mcp-Session-Id'] }));

app.post('/mcp', async (req: Request, res: Response) => {
    const requestId = singleHeader(req.headers['x-actor-request-id']);
    await requestIds.run(requestId, async () => {
        const server = getServer();
        try {
            const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
            res.on('close', () => {
                void transport.close();
                void server.close();
            });
            await server.connect(transport);
            await transport.handleRequest(req, res, req.body);
        } catch (error) {
            log.error('Error handling MCP request', { error: String(error) });
            if (!res.headersSent) {
                res.status(500).json({ jsonrpc: '2.0', error: { code: -32603, message: 'Internal server error' }, id: null });
            }
        }
    });
});

const notAllowed = (_req: Request, res: Response) => {
    res.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed.' }, id: null });
};
app.get('/mcp', notAllowed);
app.delete('/mcp', notAllowed);

app.get('/', (req: Request, res: Response) => {
    if (req.headers['x-apify-container-server-readiness-probe']) {
        res.status(200).type('text/plain').end('ok\n');
        return;
    }
    res.type('text/plain').send('Research Papers MCP server (PubMed, arXiv, ClinicalTrials.gov). Connect your MCP client to the /mcp endpoint with your Apify token.\n');
});

const PORT = Number(process.env.APIFY_CONTAINER_PORT ?? process.env.ACTOR_WEB_SERVER_PORT ?? Actor.config.get('containerPort') ?? 4321);
app.listen(PORT, () => log.info(`Research Papers MCP server listening on port ${PORT}`));

process.on('SIGINT', async () => {
    await Actor.exit();
});
