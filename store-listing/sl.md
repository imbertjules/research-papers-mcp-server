# Title
Raziskovalni MCP strežnik: PubMed, arXiv in ClinicalTrials

## Short description
MCP strežnik, ki AI agentom omogoča članke PubMed s povzetki, predtiske arXiv in študije ClinicalTrials.gov.

## Long description (README)

# Raziskovalni MCP strežnik: PubMed, arXiv in ClinicalTrials.gov

Vašemu AI agentu (Claude, ChatGPT, Cursor, kateremu koli odjemalcu MCP) omogočite **neposreden dostop do znanstvene literature**: članke PubMed s polnimi povzetki in izrazi MeSH, preprinte arXiv s povezavami do PDF-jev ter študije ClinicalTrials.gov. Namenjen je pregledom literature, preverjanju dokazov, konkurenčni obveščenosti v farmaciji in biotehnologiji ter raziskovalnim asistentom z umetno inteligenco.

## Orodja

| Orodje | Kaj vrne |
| --- | --- |
| `search_pubmed` | PMID, naslov, polni (strukturirani) povzetek, avtorji, revija, datum, DOI, izrazi MeSH. Polna skladnja poizvedb PubMed in časovno obdobje. |
| `search_arxiv` | ID arXiv, naslov, povzetek, avtorji, kategorije, datum, DOI, povezava do PDF. Ključne besede ali skladnja poizvedb arXiv. |
| `search_clinical_trials` | NCT id, naslov, status, faze, obolenja, posegi, sponzor, vpis, datumi, lokacije, povzetek. Filtriranje po obolenju, posegu, statusu. |

## Primeri pozivov

- »Poišči 10 najnovejših člankov PubMed o semaglutidu in kardiovaskularnih izidih ter povzemi ugotovitve.«
- »Kateri so najnovejši preprinti arXiv o vrednotenju generiranja, obogatenega s priklicem (RAG)?«
- »Naštej študije faze 3, ki vključujejo udeležence, za tirzepatid in navedi sponzorje.«

## Povezava

V odjemalec MCP dodajte ta URL z žetonom Apify API kot Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ali uporabite strežnik Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Pri Apify ali lastno gostovanje

- **Pri Apify (najlažje):** uporabite zgornji URL na [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Brez namestitve, plačilo po rezultatu.
- **Lastno gostovanje:** ta repozitorij je celotna izvorna koda Apify Actorja (TypeScript, Streamable HTTP na `/mcp`). Objavite ga v svoj račun Apify z ukazom `apify push`.

### Konfiguracija Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "research-papers-mcp-server": {
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## Cenik

Plačilo po rezultatu, brez naročnine:

- $0.002 na članek (PubMed ali arXiv)
- $0.002 na klinično študijo

Iskanje, ki vrne 10 člankov, stane $0.02.

## Viri podatkov

Samo uradni javni API-ji: NCBI E-utilities (PubMed), arXiv API in ClinicalTrials.gov API v2. Ključ API ni potreben.

Potrebujete množične izvoze? Glejte [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) in [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Vzdržuje Jules Imbert. Vprašanja ali ideje? Odprite issue v tem repozitoriju.
