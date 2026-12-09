# Smithery listing

Prepared copy only. Do not run `smithery auth`, `smithery mcp publish`, or any Deploy / Publish action. `smithery.yaml` is in the repository so a later publish has a valid remote config. Publishing now is not allowed: the Apify Actor is in moderation.

Smithery's config loader keeps `name`, `target`, and `startCommand`. The display name, long description, and icon below are for the Smithery settings panel. They are not extra keys in the YAML, because those keys are dropped.

Texte préparé uniquement. Ne pas lancer `smithery auth`, `smithery mcp publish`, ni aucune action Deploy / Publish. `smithery.yaml` est dans le dépôt pour qu'une publication ultérieure ait une config distante valide. Publier maintenant est exclu : l'Actor Apify est en modération.

Le chargeur de config Smithery conserve `name`, `target` et `startCommand`. Le nom affiché, la description longue et l'icône ci-dessous sont pour le panneau Smithery. Ce ne sont pas des clés YAML supplémentaires : ces clés sont ignorées.

## English

### Panel fields

| Field | Value |
| --- | --- |
| Name (`smithery.yaml`) | `research-papers-mcp-server` |
| Qualified name, once claimed | `imbertjules/research-papers-mcp-server` |
| Display name | Research MCP Server: PubMed, arXiv & ClinicalTrials |
| Target | `remote` |
| Start command | `streamableHttp` |
| URL | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| Homepage | `https://apify.com/capable_coach/research-papers-mcp-server` |
| Repository | `https://github.com/imbertjules/research-papers-mcp-server` |
| Icon | `icon.png` (512×512 PNG) in the repo root |
| License | MIT |

### Short description

Search PubMed, arXiv, and ClinicalTrials.gov from any MCP client. Real citations, abstracts, MeSH terms, PDF links, and trial records.

### Long description

Hosted Streamable HTTP MCP server for the public scientific literature. Tools:

- `search_pubmed` — PubMed via NCBI E-utilities. PMID, title, structured abstract, authors, journal, publication date, DOI, MeSH terms. Full PubMed query syntax and an optional date range.
- `search_arxiv` — arXiv API. arXiv id, title, abstract, authors, categories, date, DOI, PDF link. Keywords or arXiv query syntax.
- `search_clinical_trials` — ClinicalTrials.gov API v2. NCT id, title, status, phases, conditions, interventions, lead sponsor, enrollment, dates, up to 10 locations, brief summary.

`tools/list` does not call those APIs. Billing on the Apify Actor is $0.002 per paper or preprint returned and $0.002 per study returned. An empty search is free. Results that the pay-per-event budget does not cover are not returned.

No NCBI or arXiv API key. The Apify token is required on the hosted URL.

### Session config

`smithery.yaml` requires `apifyToken`. Smithery forwards that value unchanged to the upstream `Authorization` header (`x-from` / `x-to`). Apify expects the `Bearer` prefix, so the value includes it.

| Field | What to paste |
| --- | --- |
| Apify API token | `Bearer apify_api_…` (the word Bearer, a space, then the token) |

Example client config once the server is actually published on Smithery (do not treat this URL as live today; Smithery has not been given this server):

```json
{
  "mcpServers": {
    "research-papers": {
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Direct Apify URL above is the one that exists. A `server.smithery.ai` URL does not exist until someone publishes, which must not happen now.

### Tags

`pubmed`, `arxiv`, `clinical-trials`, `research`, `citations`, `science`

## Français

### Champs du panneau

| Champ | Valeur |
| --- | --- |
| Nom (`smithery.yaml`) | `research-papers-mcp-server` |
| Nom qualifié, une fois la fiche revendiquée | `imbertjules/research-papers-mcp-server` |
| Nom affiché | Serveur MCP recherche : PubMed, arXiv et ClinicalTrials |
| Cible | `remote` |
| Commande de démarrage | `streamableHttp` |
| URL | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| Page d'accueil | `https://apify.com/capable_coach/research-papers-mcp-server` |
| Dépôt | `https://github.com/imbertjules/research-papers-mcp-server` |
| Icône | `icon.png` (PNG 512×512) à la racine du dépôt |
| Licence | MIT |

### Description courte

Interrogez PubMed, arXiv et ClinicalTrials.gov depuis n'importe quel client MCP. Citations réelles, résumés, termes MeSH, liens PDF et fiches d'essais.

### Description longue

Serveur MCP Streamable HTTP hébergé pour la littérature scientifique publique. Outils :

- `search_pubmed` — PubMed via les E-utilities du NCBI. PMID, titre, résumé structuré, auteurs, revue, date, DOI, termes MeSH. Syntaxe PubMed complète et intervalle de dates facultatif.
- `search_arxiv` — API arXiv. Identifiant arXiv, titre, résumé, auteurs, catégories, date, DOI, lien PDF. Mots-clés ou syntaxe arXiv.
- `search_clinical_trials` — API v2 de ClinicalTrials.gov. Identifiant NCT, titre, statut, phases, pathologies, interventions, promoteur, effectif, dates, jusqu'à 10 lieux, résumé.

`tools/list` n'appelle pas ces API. La facturation de l'Actor Apify est de 0,002 $ par article ou prépublication renvoyé et de 0,002 $ par essai renvoyé. Une recherche vide est gratuite. Les résultats que le budget au résultat ne couvre pas ne sont pas renvoyés.

Aucune clé d'API NCBI ou arXiv. Le jeton Apify est obligatoire sur l'URL hébergée.

### Configuration de session

`smithery.yaml` exige `apifyToken`. Smithery transmet cette valeur telle quelle dans l'en-tête `Authorization` en amont (`x-from` / `x-to`). Apify attend le préfixe `Bearer`, donc la valeur l'inclut.

| Champ | Valeur à coller |
| --- | --- |
| Jeton d'API Apify | `Bearer apify_api_…` (le mot Bearer, un espace, puis le jeton) |

Exemple de configuration client une fois le serveur réellement publié sur Smithery (ne pas traiter cette publication comme faite ; Smithery n'a pas reçu ce serveur) :

```json
{
  "mcpServers": {
    "research-papers": {
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer VOTRE_JETON_APIFY"
      }
    }
  }
}
```

L'URL Apify ci-dessus est celle qui existe. Une URL `server.smithery.ai` n'existe qu'après une publication, ce qu'il ne faut pas faire maintenant.

### Mots-clés

`pubmed`, `arxiv`, `clinical-trials`, `research`, `citations`, `science`
