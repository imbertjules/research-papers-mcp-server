# Title
Tutkimus-MCP-palvelin: PubMed, arXiv ja ClinicalTrials

## Short description
MCP-palvelin, joka tarjoaa AI-agenteille PubMed-artikkeleita tiivistelmineen, arXiv-enpainoksia ja ClinicalTrials.gov-tutkimuksia.

## Long description (README)

# Tutkimus-MCP-palvelin: PubMed, arXiv ja ClinicalTrials.gov

Anna AI-agentillesi (Claude, ChatGPT, Cursor tai mikä tahansa MCP-asiakas) **suora pääsy tieteelliseen kirjallisuuteen**: PubMed-artikkelit täysine tiivistelmineen ja MeSH-termeineen, arXiv-preprintit PDF-linkkeineen ja ClinicalTrials.gov-tutkimukset. Sopii kirjallisuuskatsauksiin, näytön arviointiin, lääkealan ja bioteollisuuden kilpailuanalyysiin sekä AI-tutkimusavustajille.

## Työkalut

| Työkalu | Mitä se palauttaa |
| --- | --- |
| `search_pubmed` | PMID, otsikko, täysi (jäsennetty) tiivistelmä, tekijät, lehti, päivämäärä, DOI, MeSH-termit. Täysi PubMed-kyselysyntaksi ja aikaväli. |
| `search_arxiv` | arXiv-tunnus, otsikko, tiivistelmä, tekijät, kategoriat, päivämäärä, DOI, PDF-linkki. Avainsanat tai arXiv-kyselysyntaksi. |
| `search_clinical_trials` | NCT-tunnus, otsikko, tila, vaiheet, sairaudet, interventiot, sponsori, osallistujamäärä, päivämäärät, paikat, yhteenveto. Suodata sairauden, intervention ja tilan mukaan. |

## Esimerkkipyynnöt

- ”Etsi 10 uusinta PubMed-artikkelia semaglutidista ja sydän- ja verisuonituloksista ja tiivistä löydökset.”
- ”Mitkä ovat uusimmat arXiv-preprintit retrieval-augmented generation -arvioinnista?”
- ”Listaa vaiheen 3 tutkimukset, jotka rekrytoivat osallistujia tirzepatidille, ja kuka niitä sponsoroi.”

## Yhdistäminen

Lisää tämä URL MCP-asiakkaaseen Apify API -tunnuksella Bearer-tokenina:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Tai käytä Apify MCP -palvelinta: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Isännöity tai oma asennus

- **Isännöity (helpoin):** käytä yllä olevaa URL-osoitetta [Apifyssa](https://apify.com/capable_coach/research-papers-mcp-server). Ei asennusta, maksu tuloksen mukaan.
- **Oma asennus:** tämä tietovarasto on Apify-actorin koko lähdekoodi (TypeScript, Streamable HTTP polussa `/mcp`). Julkaise se omalle Apify-tilillesi komennolla `apify push`.

### Claude Desktop / Cursor -asetus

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

## Hinnoittelu

Maksu tuloksen mukaan, ei tilausta:

- $0.002 artikkelia kohti (PubMed tai arXiv)
- $0.002 kliinistä tutkimusta kohti

Haku, joka palauttaa 10 artikkelia, maksaa $0.02.

## Tietolähteet

Vain viralliset julkiset API:t: NCBI E-utilities (PubMed), arXiv API ja ClinicalTrials.gov API v2. API-avainta ei tarvita.

Tarvitsetko massavientiä? Katso [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) ja [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Ylläpitäjä: Jules Imbert. Kysymyksiä tai ideoita? Avaa issue tässä tietovarastossa.
