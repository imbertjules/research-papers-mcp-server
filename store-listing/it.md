# Title
Server MCP di ricerca: PubMed, arXiv e ClinicalTrials

## Short description
Server MCP che offre agli agenti IA articoli PubMed con abstract, preprint arXiv e studi ClinicalTrials.gov.

## Long description (README)

# Server MCP per la ricerca: PubMed, arXiv e ClinicalTrials.gov

Offri al tuo agente IA (Claude, ChatGPT, Cursor o qualsiasi client MCP) **accesso diretto alla letteratura scientifica**: articoli PubMed con abstract completi e termini MeSH, preprint arXiv con link PDF e studi su ClinicalTrials.gov. Pensato per revisioni della letteratura, verifica delle evidenze, analisi competitiva nel farmaceutico e nel biotech e assistenti di ricerca IA.

## Strumenti

| Strumento | Cosa restituisce |
| --- | --- |
| `search_pubmed` | PMID, titolo, abstract completo (strutturato), autori, rivista, data, DOI, termini MeSH. Sintassi completa delle query PubMed e intervallo di date. |
| `search_arxiv` | ID arXiv, titolo, abstract, autori, categorie, data, DOI, link PDF. Parole chiave o sintassi query arXiv. |
| `search_clinical_trials` | ID NCT, titolo, stato, fasi, condizioni, interventi, sponsor, arruolamento, date, sedi, riepilogo. Filtri per condizione, intervento e stato. |

## Esempi di prompt

- «Trova i 10 articoli PubMed più recenti su semaglutide ed esiti cardiovascolari e riassumi i risultati.»
- «Quali sono i preprint arXiv più recenti sulla valutazione della generazione aumentata dal recupero (RAG)?»
- «Elenca gli studi di fase 3 in reclutamento per tirzepatide e indica gli sponsor.»

## Connessione

Aggiungi questo URL al client MCP, con il token API Apify come Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Oppure usa il server MCP Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## In hosting o sul tuo account

- **In hosting (più semplice):** usa l’URL sopra su [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nessuna installazione; pagamento a risultato.
- **Sul tuo account:** questo repository contiene il codice sorgente completo dell’Actor Apify (TypeScript, Streamable HTTP su `/mcp`). Pubblicalo sul tuo account Apify con `apify push`.

### Configurazione Claude Desktop / Cursor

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

## Prezzi

Pagamento a risultato, senza abbonamento:

- $0.002 per articolo (PubMed o arXiv)
- $0.002 per studio clinico

Una ricerca che restituisce 10 articoli costa $0.02.

## Fonti dati

Solo API pubbliche ufficiali: NCBI E-utilities (PubMed), API arXiv e API ClinicalTrials.gov v2. Nessuna chiave API necessaria.

Ti servono export di massa? Vedi [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) e [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Mantenuto da Jules Imbert. Domande o idee? Apri una issue in questo repository.
