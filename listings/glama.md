# Glama listing

Prepared copy only. Do not submit this server, do not click **Add MCP Server**, and do not publish a Glama release while the Apify Actor is in moderation.

Glama can list this server in two ways. Use the hosted connector. The process does not read the Apify token; the Apify gateway does, so a health check without a token is expected to fail until a test profile exists.

Texte préparé uniquement. Ne pas soumettre le serveur, ne pas cliquer sur **Add MCP Server**, et ne pas publier de release Glama tant que l'Actor Apify est en modération.

## English

### Listing type

Hosted connector (Streamable HTTP). A GitHub source submission is a second option after moderation, because `glama.json` is already in the repository root. Glama also imports Streamable HTTP servers from the official MCP Registry about once an hour. That import happens only after a registry publish, which is also out of scope for this change.

### Name

Research MCP Server: PubMed, arXiv & ClinicalTrials

### Short description

Search PubMed, arXiv, and ClinicalTrials.gov from any MCP client. Returns real citations, abstracts, MeSH terms, PDF links, and trial records.

### Long description

Research MCP Server gives an AI client three tools over the public scientific record: `search_pubmed` (PMID, title, structured abstract, authors, journal, date, DOI, MeSH terms, full PubMed query syntax), `search_arxiv` (arXiv id, abstract, authors, categories, DOI, PDF link), and `search_clinical_trials` (NCT id, status, phases, conditions, interventions, sponsor, enrollment, dates, locations, summary).

The hosted transport is Streamable HTTP, not legacy SSE. `POST /mcp` handles JSON-RPC. `tools/list` does not call PubMed, arXiv, or ClinicalTrials.gov and does not create a charge. A search is billed by the hosted Apify Actor at $0.002 per paper or preprint returned and $0.002 per study returned. Empty results are not billed.

Data comes from NCBI E-utilities, the arXiv API, and the ClinicalTrials.gov API v2. No NCBI or arXiv key is required. The Apify gateway requires `Authorization: Bearer <Apify API token>` on the hosted URL. This repository does not read that header.

Source and license: https://github.com/imbertjules/research-papers-mcp-server (MIT). Maintainer in `glama.json`: `imbertjules`. Icon: `icon.png` in the repository (512×512 PNG).

### Endpoint

```text
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Transport: `streamable-http`.

Alternative gateway URL (underscored username):

```text
https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server
```

### Install config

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

### Categories and tags

Science, Research, Health, Academic.

Tags: `pubmed`, `arxiv`, `clinical-trials`, `citations`, `literature-review`, `mcp`.

### Auth note for the test profile

After the listing exists, a health check needs a dedicated Apify token in the Glama test profile. Do not put that token in the public description, in email, or in this file. Domain verification cannot prove control of an `apify.actor` host. The path Glama documents for that case is a later official-registry publish under `io.github.imbertjules/research-papers-mcp-server`, using the same URL. Do not publish it now.

### Do not do this yet

- Do not submit the connector or the GitHub repository.
- Do not configure or publish a Glama Docker release. The Dockerfile is an Apify Actor image (`apify/actor-node`), not a Glama hosting target.
- Do not edit the Apify Console listing, logo, or pricing.

## Français

### Type de fiche

Connecteur hébergé (Streamable HTTP). Le dépôt GitHub peut aussi être proposé plus tard : `glama.json` est déjà à la racine et nomme le mainteneur. Glama importe aussi, environ une fois par heure, les serveurs Streamable HTTP publiés dans le registre MCP officiel. Cette importation n'a lieu qu'après une publication dans le registre, hors périmètre de ce changement.

### Nom

Serveur MCP recherche : PubMed, arXiv et ClinicalTrials

### Description courte

Interrogez PubMed, arXiv et ClinicalTrials.gov depuis n'importe quel client MCP. Citations réelles, résumés, termes MeSH, liens PDF et fiches d'essais.

### Description longue

Le serveur MCP recherche expose trois outils sur les bases publiques : `search_pubmed` (PMID, titre, résumé structuré, auteurs, revue, date, DOI, termes MeSH, syntaxe PubMed complète), `search_arxiv` (identifiant arXiv, résumé, auteurs, catégories, DOI, lien PDF) et `search_clinical_trials` (identifiant NCT, statut, phases, pathologies, interventions, promoteur, effectif, dates, lieux, résumé).

Le transport hébergé est Streamable HTTP, pas l'ancien SSE. `POST /mcp` porte le JSON-RPC. `tools/list` n'appelle ni PubMed, ni arXiv, ni ClinicalTrials.gov, et ne crée pas de facturation. Une recherche est facturée par l'Actor Apify hébergé : 0,002 $ par article ou prépublication renvoyé, 0,002 $ par essai renvoyé. Un résultat vide n'est pas facturé.

Les données viennent des E-utilities du NCBI, de l'API arXiv et de l'API v2 de ClinicalTrials.gov. Aucune clé NCBI ou arXiv n'est nécessaire. La passerelle Apify exige `Authorization: Bearer <jeton d'API Apify>` sur l'URL hébergée. Ce dépôt ne lit pas cet en-tête.

Code et licence : https://github.com/imbertjules/research-papers-mcp-server (MIT). Mainteneur dans `glama.json` : `imbertjules`. Icône : `icon.png` dans le dépôt (PNG 512×512).

### Point d'accès

```text
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Transport : `streamable-http`.

URL de la passerelle Apify (nom d'utilisateur avec des tirets bas) :

```text
https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server
```

### Configuration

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

### Catégories et mots-clés

Science, Recherche, Santé, Académique.

Mots-clés : `pubmed`, `arxiv`, `clinical-trials`, `citations`, `literature-review`, `mcp`.

### Authentification pour le profil de test

Quand la fiche existera, le contrôle de santé aura besoin d'un jeton Apify dédié dans le profil de test Glama. Ne pas mettre ce jeton dans la description publique, dans un e-mail, ni dans ce fichier. La vérification de domaine ne prouve pas le contrôle d'un hôte `apify.actor`. La voie que Glama documente pour ce cas est une publication ultérieure dans le registre officiel sous `io.github.imbertjules/research-papers-mcp-server`, avec la même URL. Ne pas la publier maintenant.

### À ne pas faire pour l'instant

- Ne pas soumettre le connecteur ni le dépôt GitHub.
- Ne pas configurer ni publier de release Docker Glama. Le Dockerfile est une image d'Actor Apify (`apify/actor-node`), pas une cible d'hébergement Glama.
- Ne pas modifier la fiche, le logo ou le tarif dans la console Apify.
