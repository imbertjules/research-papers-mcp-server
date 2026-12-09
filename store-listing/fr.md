# Title
Serveur MCP de recherche : PubMed, arXiv et ClinicalTrials

## Short description
Serveur MCP qui donne aux agents IA l’accès aux articles PubMed avec résumés, aux prépublications arXiv et aux études ClinicalTrials.gov.

## Long description (README)

# Serveur MCP de recherche : PubMed, arXiv et ClinicalTrials.gov

Offrez à votre agent IA (Claude, ChatGPT, Cursor ou tout client MCP) un **accès direct à la littérature scientifique** : articles PubMed avec résumés complets et termes MeSH, preprints arXiv avec liens PDF, et études ClinicalTrials.gov. Conçu pour les revues de littérature, la vérification des données probantes, la veille concurrentielle en pharma et biotech, et les assistants de recherche IA.

## Outils

| Outil | Ce qu’il renvoie |
| --- | --- |
| `search_pubmed` | PMID, titre, résumé complet (structuré), auteurs, revue, date, DOI, termes MeSH. Syntaxe de requête PubMed complète et plage de dates. |
| `search_arxiv` | Identifiant arXiv, titre, résumé, auteurs, catégories, date, DOI, lien PDF. Mots-clés ou syntaxe de requête arXiv. |
| `search_clinical_trials` | Identifiant NCT, titre, statut, phases, pathologies, interventions, promoteur, nombre de participants, dates, lieux, résumé. Filtres par pathologie, intervention, statut. |

## Exemples de prompts

- « Trouve les 10 articles PubMed les plus récents sur le sémaglutide et les résultats cardiovasculaires, et résume les conclusions. »
- « Quels sont les derniers preprints arXiv sur l’évaluation de la génération augmentée par récupération (RAG) ? »
- « Liste les essais de phase 3 en recrutement pour le tirzépatide et indique leurs promoteurs. »

## Connexion

Ajoutez cette URL à votre client MCP, avec votre jeton d’API Apify comme jeton Bearer :

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ou utilisez le serveur MCP Apify : `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hébergé ou auto-hébergé

- **Hébergé (le plus simple) :** utilisez l’URL ci-dessus sur [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Rien à installer, paiement à l’usage par résultat.
- **Auto-hébergé :** ce dépôt contient le code source complet de l’Actor Apify (TypeScript, Streamable HTTP sur `/mcp`). Déployez-le sur votre compte Apify avec `apify push`.

### Configuration Claude Desktop / Cursor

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

## Tarification

Paiement par résultat, sans abonnement :

- $0.002 par article (PubMed ou arXiv)
- $0.002 par essai clinique

Une recherche renvoyant 10 articles coûte $0.02.

## Sources de données

API publiques officielles uniquement : NCBI E-utilities (PubMed), l’API arXiv et l’API ClinicalTrials.gov v2. Aucune clé API requise.

Besoin d’exports en masse ? Voir [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) et [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintenu par Jules Imbert. Questions ou idées ? Ouvrez une issue dans ce dépôt.
