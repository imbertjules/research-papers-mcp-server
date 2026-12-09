# Title
Research-MCP-Server: PubMed, arXiv und ClinicalTrials

## Short description
MCP-Server für KI-Agenten: PubMed-Artikel mit Abstracts, arXiv-Preprints und ClinicalTrials.gov-Studien.

## Long description (README)

# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Geben Sie Ihrem KI-Agenten (Claude, ChatGPT, Cursor oder jedem MCP-Client) **direkten Zugang zur Fachliteratur**: PubMed-Artikel mit vollständigen Abstracts und MeSH-Begriffen, arXiv-Preprints mit PDF-Links sowie Studien auf ClinicalTrials.gov. Ideal für Literaturrecherchen, Evidenzprüfungen, Wettbewerbsanalysen in Pharma und Biotech sowie KI-Forschungsassistenten.

## Werkzeuge

| Werkzeug | Rückgabe |
| --- | --- |
| `search_pubmed` | PMID, Titel, vollständiges (strukturiertes) Abstract, Autoren, Zeitschrift, Datum, DOI, MeSH-Begriffe. Vollständige PubMed-Abfragesyntax und Datumsbereich. |
| `search_arxiv` | arXiv-ID, Titel, Abstract, Autoren, Kategorien, Datum, DOI, PDF-Link. Stichwörter oder arXiv-Abfragesyntax. |
| `search_clinical_trials` | NCT-ID, Titel, Status, Phasen, Erkrankungen, Interventionen, Sponsor, Einschreibung, Datumsangaben, Standorte, Zusammenfassung. Filter nach Erkrankung, Intervention, Status. |

## Beispiel-Prompts

- „Finde die 10 neuesten PubMed-Artikel zu Semaglutid und kardiovaskulären Endpunkten und fasse die Ergebnisse zusammen.“
- „Was sind die neuesten arXiv-Preprints zur Evaluation von Retrieval-Augmented Generation?“
- „Liste rekrutierende Phase-3-Studien zu Tirzepatid und nenne die Sponsoren.“

## Verbindung

Fügen Sie diese URL in Ihren MCP-Client ein und nutzen Sie Ihr Apify-API-Token als Bearer-Token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Oder nutzen Sie den Apify-MCP-Server: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Gehostet oder selbst gehostet

- **Gehostet (am einfachsten):** Verwenden Sie die URL oben auf [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Keine Installation, Abrechnung pro Ergebnis.
- **Selbst gehostet:** Dieses Repository enthält den vollständigen Quellcode des Apify Actors (TypeScript, Streamable HTTP unter `/mcp`). Stellen Sie ihn mit `apify push` in Ihrem Apify-Konto bereit.

### Claude Desktop / Cursor-Konfiguration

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

## Preise

Bezahlung pro Ergebnis, kein Abo:

- $0.002 pro Artikel (PubMed oder arXiv)
- $0.002 pro klinischer Studie

Eine Suche mit 10 Artikeln kostet $0.02.

## Datenquellen

Nur offizielle öffentliche APIs: NCBI E-utilities (PubMed), die arXiv-API und die ClinicalTrials.gov API v2. Kein API-Schlüssel erforderlich.

Sie brauchen stattdessen Massenexporte? Siehe [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) und [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Betreut von Jules Imbert. Fragen oder Ideen? Öffnen Sie ein Issue in diesem Repository.
