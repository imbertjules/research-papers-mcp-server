# Title
Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

## Short description
Διακομιστής MCP για AI agents (Claude, ChatGPT, Cursor): άμεση πρόσβαση σε άρθρα PubMed με περιλήψεις και MeSH, προδημοσιεύσεις arXiv και κλινικές μελέτες ClinicalTrials.gov. Για συγκρίσεις βιβλιογραφίας, έλεγχο τεκμηρίων και ανταγωνιστική νοημοσύνη στο bio/pharma.

## Long description (README)

# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Δώστε στον AI agent σας (Claude, ChatGPT, Cursor, οποιονδήποτε MCP client) **άμεση πρόσβαση στην επιστημονική βιβλιογραφία**: άρθρα PubMed (πλήρης δομημένη περίληψη και όροι MeSH), προδημοσιεύσεις arXiv (σύνδεσμοι PDF) και μελέτες ClinicalTrials.gov. Σχεδιασμένο για συγκρίσεις βιβλιογραφίας, έλεγχο τεκμηρίων, ανταγωνιστική νοημοσύνη στη φαρμακοβιομηχανία και βιοτεχνολογία, και βοηθούς έρευνας AI.

## Tools

| Tool | Τι επιστρέφει |
| --- | --- |
| `search_pubmed` | PMID, τίτλος, πλήρης (δομημένη) περίληψη, συγγραφείς, περιοδικό, ημερομηνία, DOI, MeSH. Πλήρη σύνταξη ερωτήματος PubMed και εύρος ημερομηνιών. |
| `search_arxiv` | arXiv id, τίτλος, περίληψη, συγγραφείς, κατηγορίες, ημερομηνία, DOI, σύνδεσμος PDF. Λέξεις-κλειδιά ή σύνταξη ερωτήματος arXiv. |
| `search_clinical_trials` | NCT id, τίτλος, κατάσταση, φάσεις, παθήσεις, παρεμβάσεις, χορηγός, εγγραφή, ημερομηνίες, τοποθεσίες, περίληψη. Φίλτρο κατά πάθηση, παρέμβαση, κατάσταση. |

## Example prompts

- «Βρες τις 10 πιο πρόσφατες δημοσιεύσεις PubMed για τη σεμαγλουτίδη και καρδιαγγειακά αποτελέσματα και σύνοψε τα ευρήματα.»
- «Ποιες είναι οι νεότερες προδημοσιεύσεις arXiv για την αξιολόγηση retrieval-augmented generation;»
- «Κατάγραψε κλινικές δοκιμές φάσης 3 που αναζητούν συμμετέχοντες για tirzepatide και ποιοι είναι οι χορηγοί.»

## Connect

Προσθέστε αυτό το URL στον MCP client σας, με το Apify API token ως Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ή χρησιμοποιήστε τον Apify MCP server: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **Hosted (πιο εύκολο):** χρησιμοποιήστε το URL παραπάνω στο [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Χωρίς εγκατάσταση, πληρωμή ανά αποτέλεσμα.
- **Self-hosted:** αυτό το αποθετήριο είναι ο πλήρης πηγαίος κώδικας του Apify Actor (TypeScript, Streamable HTTP στο `/mcp`). Αναπτύξτε στον δικό σας λογαριασμό Apify με `apify push`.

### Claude Desktop / Cursor config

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

## Pricing

Πληρωμή ανά αποτέλεσμα, χωρίς συνδρομή:

- $0.002 ανά άρθρο (PubMed ή arXiv)
- $0.002 ανά κλινική δοκιμή

Μια αναζήτηση που επιστρέφει 10 άρθρα κοστίζει $0.02.

## Data sources

Μόνο επίσημα δημόσια API: NCBI E-utilities (PubMed), arXiv API και ClinicalTrials.gov API v2. Δεν απαιτείται κλειδί API.

Χρειάζεστε μαζικές εξαγωγές; Δείτε [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) και [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
