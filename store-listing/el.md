# Title
Διακομιστής MCP έρευνας: PubMed, arXiv και ClinicalTrials

## Short description
Διακομιστής MCP για πράκτορες AI: άρθρα PubMed με περιλήψεις, προδημοσιεύσεις arXiv και μελέτες ClinicalTrials.gov.

## Long description (README)

# Διακομιστής MCP έρευνας: PubMed, arXiv και ClinicalTrials.gov

Δώστε στον πράκτορα AI σας (Claude, ChatGPT, Cursor ή οποιονδήποτε πελάτη MCP) **άμεση πρόσβαση στην επιστημονική βιβλιογραφία**: άρθρα PubMed με πλήρη δομημένη περίληψη και όρους MeSH, προδημοσιεύσεις arXiv με συνδέσμους PDF και μελέτες στο ClinicalTrials.gov. Προορίζεται για βιβλιογραφικές ανασκοπήσεις, έλεγχο τεκμηρίων, ανάλυση ανταγωνισμού στη φαρμακοβιομηχανία και τη βιοτεχνολογία, καθώς και για βοηθούς έρευνας με AI.

## Εργαλεία

| Εργαλείο | Τι επιστρέφει |
| --- | --- |
| `search_pubmed` | PMID, τίτλος, πλήρης (δομημένη) περίληψη, συγγραφείς, περιοδικό, ημερομηνία, DOI, όροι MeSH. Πλήρης σύνταξη ερωτημάτων PubMed και εύρος ημερομηνιών. |
| `search_arxiv` | arXiv id, τίτλος, περίληψη, συγγραφείς, κατηγορίες, ημερομηνία, DOI, σύνδεσμος PDF. Λέξεις-κλειδιά ή σύνταξη ερωτήματος arXiv. |
| `search_clinical_trials` | Αναγνωριστικό NCT, τίτλος, κατάσταση, φάσεις, παθήσεις, παρεμβάσεις, χορηγός, αριθμός συμμετεχόντων, ημερομηνίες, τοποθεσίες, σύνοψη. Φιλτράρισμα κατά πάθηση, παρέμβαση και κατάσταση. |

## Παραδείγματα εντολών

- «Βρες τις 10 πιο πρόσφατες δημοσιεύσεις PubMed για τη σεμαγλουτίδη και τις καρδιαγγειακές εκβάσεις και σύνοψε τα ευρήματα.»
- «Ποιες είναι οι νεότερες προδημοσιεύσεις στο arXiv για την αξιολόγηση της retrieval-augmented generation;»
- «Κατάγραψε τις κλινικές δοκιμές φάσης 3 που αναζητούν συμμετέχοντες για την τιρζεπατίδη και ποιοι είναι οι χορηγοί.»

## Σύνδεση

Προσθέστε αυτό το URL στον πελάτη MCP, με το διακριτικό API της Apify ως Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ή χρησιμοποιήστε τον διακομιστή MCP της Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Φιλοξενούμενο ή στο δικό σας περιβάλλον

- **Φιλοξενούμενο (πιο εύκολο):** χρησιμοποιήστε το URL παραπάνω στο [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Χωρίς εγκατάσταση, πληρωμή ανά αποτέλεσμα.
- **Στο δικό σας περιβάλλον:** αυτό το αποθετήριο είναι ο πλήρης πηγαίος κώδικας του Apify Actor (TypeScript, Streamable HTTP στο `/mcp`). Δημοσιεύστε τον στον δικό σας λογαριασμό Apify με `apify push`.

### Ρύθμιση Claude Desktop / Cursor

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

## Τιμές

Πληρωμή ανά αποτέλεσμα, χωρίς συνδρομή:

- $0.002 ανά άρθρο (PubMed ή arXiv)
- $0.002 ανά κλινική δοκιμή

Μια αναζήτηση που επιστρέφει 10 άρθρα κοστίζει $0.02.

## Πηγές δεδομένων

Μόνο επίσημα δημόσια API: NCBI E-utilities (PubMed), arXiv API και ClinicalTrials.gov API v2. Δεν απαιτείται κλειδί API.

Χρειάζεστε μαζικές εξαγωγές; Δείτε [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) και [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Συντηρείται από τον Jules Imbert. Ερωτήσεις ή ιδέες; Ανοίξτε ένα issue σε αυτό το αποθετήριο.
