# Title
Serwer MCP do badań: PubMed, arXiv i ClinicalTrials

## Short description
Serwer MCP dający agentom AI artykuły PubMed z abstraktami, preprinty arXiv oraz badania z ClinicalTrials.gov.

## Long description (README)

# Serwer MCP do badań: PubMed, arXiv i ClinicalTrials.gov

Zapewnij agentowi AI (Claude, ChatGPT, Cursor lub dowolnemu klientowi MCP) **bezpośredni dostęp do literatury naukowej**: artykuły PubMed z pełnymi abstraktami i hasłami MeSH, preprinty arXiv z linkami do PDF oraz badania ClinicalTrials.gov. Stworzony do przeglądów literatury, weryfikacji dowodów, analizy konkurencji w farmacji i biotechu oraz asystentów badawczych opartych na AI.

## Narzędzia

| Narzędzie | Co zwraca |
| --- | --- |
| `search_pubmed` | PMID, tytuł, pełny (ustrukturyzowany) abstrakt, autorzy, czasopismo, data, DOI, hasła MeSH. Pełna składnia zapytań PubMed i zakres dat. |
| `search_arxiv` | ID arXiv, tytuł, abstrakt, autorzy, kategorie, data, DOI, link do PDF. Słowa kluczowe lub składnia zapytań arXiv. |
| `search_clinical_trials` | ID NCT, tytuł, status, fazy, schorzenia, interwencje, sponsor, rekrutacja, daty, lokalizacje, podsumowanie. Filtry: schorzenie, interwencja, status. |

## Przykładowe prompty

- „Znajdź 10 najnowszych artykułów PubMed o semaglutydzie i wynikach sercowo-naczyniowych i streść wnioski.“
- „Jakie są najnowsze preprinty arXiv o ocenie retrieval-augmented generation?“
- „Wypisz badania fazy 3 w rekrutacji dotyczące tirzepatydu i podaj sponsorów.“

## Połączenie

Dodaj ten adres URL do klienta MCP, używając tokena Apify API jako Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Możesz też użyć serwera MCP Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosting lub własna instalacja

- **Hosting (najprościej):** użyj powyższego adresu na [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Bez instalacji — płatność za wynik.
- **Własna instalacja:** to repozytorium to pełne źródło Actora Apify (TypeScript, Streamable HTTP pod `/mcp`). Wdróż na swoje konto Apify poleceniem `apify push`.

### Konfiguracja Claude Desktop / Cursor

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

## Cennik

Płatność za wynik, bez subskrypcji:

- $0.002 za artykuł (PubMed lub arXiv)
- $0.002 za badanie kliniczne

Wyszukiwanie zwracające 10 artykułów kosztuje $0.02.

## Źródła danych

Wyłącznie oficjalne publiczne API: NCBI E-utilities (PubMed), API arXiv oraz API ClinicalTrials.gov v2. Klucz API nie jest wymagany.

Potrzebujesz eksportów masowych? Zobacz [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) i [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Utrzymywany przez Julesa Imberta. Pytania lub pomysły? Otwórz issue w tym repozytorium.
