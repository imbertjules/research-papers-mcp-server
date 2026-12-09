# Title
Kutatási MCP-szerver: PubMed, arXiv és ClinicalTrials

## Short description
MCP-szerver, amely AI ügynökök számára PubMed-cikkeket kivonatokkal, arXiv előnézeti anyagokat és ClinicalTrials.gov-tanulmányokat tesz elérhetővé.

## Long description (README)

# Kutatási MCP-szerver: PubMed, arXiv és ClinicalTrials.gov

Adjon AI-ügynökének (Claude, ChatGPT, Cursor vagy bármely MCP-kliens) **közvetlen hozzáférést a tudományos irodalomhoz**: PubMed-cikkeket teljes kivonatokkal és MeSH-kifejezésekkel, arXiv-preprinteket PDF-hivatkozásokkal, valamint ClinicalTrials.gov-tanulmányokat. Irodalmi áttekintésekhez, a bizonyítékok ellenőrzéséhez, versenyelemzéshez a gyógyszeriparban és a biotechben, valamint AI-kutatási asszisztensekhez készült.

## Eszközök

| Eszköz | Mit ad vissza |
| --- | --- |
| `search_pubmed` | PMID, cím, teljes (strukturált) kivonat, szerzők, folyóirat, dátum, DOI, MeSH kifejezések. Teljes PubMed-lekérdezési szintaxis és dátumtartomány. |
| `search_arxiv` | arXiv-azonosító, cím, kivonat, szerzők, kategóriák, dátum, DOI, PDF-hivatkozás. Kulcsszavak vagy arXiv-lekérdezés. |
| `search_clinical_trials` | NCT-azonosító, cím, státusz, fázisok, betegségek, beavatkozások, szponzor, létszám, dátumok, helyszínek, összefoglaló. Szűrés betegség, beavatkozás és státusz szerint. |

## Példa utasítások

- „Keresd meg a 10 legfrissebb PubMed-cikket a semaglutidról és a kardiovaszkuláris kimenetelekről, és foglald össze az eredményeket.”
- „Melyek a legújabb arXiv-preprintek a retrieval-augmented generation (RAG) értékeléséről?”
- „Sorold fel a tirzepatidra rekrutáló 3. fázisú vizsgálatokat, és ki a szponzoruk.”

## Csatlakozás

Adja hozzá ezt az URL-t az MCP-klienshez Apify API-tokennel Bearer tokenként:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Vagy használja az Apify MCP-szervert: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosztolt vagy saját üzemeltetés

- **Hosztolt (legegyszerűbb):** használja a fenti URL-t az [Apify](https://apify.com/capable_coach/research-papers-mcp-server) oldalon. Nincs telepítés, eredményenkénti díjazás.
- **Saját üzemeltetés:** ez a repozitórium az Apify Actor teljes forráskódja (TypeScript, Streamable HTTP a `/mcp` útvonalon). Tegye közzé a saját Apify-fiókjában az `apify push` paranccsal.

### Claude Desktop / Cursor konfiguráció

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

## Árazás

Eredményenkénti díj, előfizetés nélkül:

- $0.002 cikkenként (PubMed vagy arXiv)
- $0.002 klinikai vizsgálatonként

Egy 10 cikket visszaadó keresés $0.02-ba kerül.

## Adatforrások

Csak hivatalos nyilvános API-k: NCBI E-utilities (PubMed), az arXiv API és a ClinicalTrials.gov API v2. API-kulcs nem szükséges.

Tömeges export kell? Lásd: [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) és [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Karbantartó: Jules Imbert. Kérdés vagy ötlet? Nyisson issue-t ebben a repozitóriumban.
