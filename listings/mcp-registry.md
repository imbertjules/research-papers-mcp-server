# Official MCP Registry listing

Prepared copy only. Do not install a publisher token, do not run `mcp-publisher login`, and do not run `mcp-publisher publish`. The manifest to publish later is `server.json` at the repository root. Schema: `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`.

The registry description field is limited to 100 characters. The title is limited to 100 characters. The icon `src` must be an `https` URL of at most 255 characters. There is no `packages` entry: this server is not an npm, PyPI, or OCI package. Clients install it as a remote.

The icon URL points at `main`. It returns 404 until `icon.png` is on the default branch. Do not publish before that URL is live. The registry does not accept a relative path.

Texte préparé uniquement. Ne pas installer de jeton d'éditeur, ne pas lancer `mcp-publisher login`, et ne pas lancer `mcp-publisher publish`. Le manifeste à publier plus tard est `server.json` à la racine du dépôt. Schéma : `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`.

Le champ description du registre est limité à 100 caractères. Le titre est limité à 100 caractères. Le `src` de l'icône doit être une URL `https` d'au plus 255 caractères. Il n'y a pas d'entrée `packages` : ce serveur n'est pas un paquet npm, PyPI ou OCI. Les clients l'installent comme serveur distant.

L'URL de l'icône pointe vers `main`. Elle renvoie 404 tant que `icon.png` n'est pas sur la branche par défaut. Ne pas publier avant que cette URL réponde. Le registre n'accepte pas un chemin relatif.

## English

### Identity

| Field | Value |
| --- | --- |
| `name` | `io.github.imbertjules/research-papers-mcp-server` |
| Namespace proof | GitHub account `imbertjules` (GitHub auth). This does not prove control of the `apify.actor` host. |
| `title` | Research MCP Server: PubMed, arXiv & ClinicalTrials |
| `description` | Search PubMed, arXiv, and ClinicalTrials.gov. Returns citations, abstracts, and trial records. |
| `version` | `1.0.0` |
| `websiteUrl` | `https://apify.com/capable_coach/research-papers-mcp-server` |
| Repository | `https://github.com/imbertjules/research-papers-mcp-server` (`source`: `github`) |
| Icon | `https://raw.githubusercontent.com/imbertjules/research-papers-mcp-server/main/icon.png` (`image/png`, `512x512`) |

### Remote

| Field | Value |
| --- | --- |
| Transport | `streamable-http` |
| URL | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| Header | `Authorization` |
| Header template | `Bearer {apify_token}` |
| Variable | `apify_token` (required, secret) |

The server must be publicly reachable at that URL when it is published. SSE is not offered. `GET /mcp` returns 405 on purpose.

### Install config a registry client should produce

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

### What the tools are

- `search_pubmed` — PubMed papers with PMID, abstract, MeSH terms, DOI.
- `search_arxiv` — arXiv preprints with categories and a PDF link.
- `search_clinical_trials` — ClinicalTrials.gov studies with NCT id, status, phase, and sponsor.

### Later publish steps (do not run)

When moderation is finished, `icon.png` is on `main`, and the hosted URL answers `initialize` plus `tools/list` with a real token:

1. Install `mcp-publisher` from the official registry releases.
2. `mcp-publisher login github` as `imbertjules`.
3. From this repository, `mcp-publisher publish`.

Stop if validation complains that the icon URL is not reachable. Do not switch the namespace to a domain you do not control.

## Français

### Identité

| Champ | Valeur |
| --- | --- |
| `name` | `io.github.imbertjules/research-papers-mcp-server` |
| Preuve d'espace de noms | Compte GitHub `imbertjules` (auth GitHub). Cela ne prouve pas le contrôle de l'hôte `apify.actor`. |
| `title` | Research MCP Server: PubMed, arXiv & ClinicalTrials |
| `description` | Search PubMed, arXiv, and ClinicalTrials.gov. Returns citations, abstracts, and trial records. |
| `version` | `1.0.0` |
| `websiteUrl` | `https://apify.com/capable_coach/research-papers-mcp-server` |
| Dépôt | `https://github.com/imbertjules/research-papers-mcp-server` (`source` : `github`) |
| Icône | `https://raw.githubusercontent.com/imbertjules/research-papers-mcp-server/main/icon.png` (`image/png`, `512x512`) |

La description et le titre restent en anglais dans `server.json` : ce sont les chaînes exactes du manifeste, pas une traduction. Le texte de présentation français est celui des autres fiches.

### Serveur distant

| Champ | Valeur |
| --- | --- |
| Transport | `streamable-http` |
| URL | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| En-tête | `Authorization` |
| Modèle d'en-tête | `Bearer {apify_token}` |
| Variable | `apify_token` (obligatoire, secret) |

Le serveur doit être joignable publiquement à cette URL au moment de la publication. Le SSE n'est pas proposé. `GET /mcp` renvoie 405 exprès.

### Configuration qu'un client du registre doit produire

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

### Outils

- `search_pubmed` — articles PubMed avec PMID, résumé, termes MeSH, DOI.
- `search_arxiv` — prépublications arXiv avec catégories et lien PDF.
- `search_clinical_trials` — essais ClinicalTrials.gov avec identifiant NCT, statut, phase et promoteur.

### Étapes de publication ultérieures (ne pas les lancer)

Quand la modération sera terminée, que `icon.png` sera sur `main`, et que l'URL hébergée répondra à `initialize` puis `tools/list` avec un vrai jeton :

1. Installer `mcp-publisher` depuis les publications du registre officiel.
2. `mcp-publisher login github` avec le compte `imbertjules`.
3. Depuis ce dépôt, `mcp-publisher publish`.

S'arrêter si la validation signale que l'URL de l'icône n'est pas joignable. Ne pas changer l'espace de noms pour un domaine que vous ne contrôlez pas.
