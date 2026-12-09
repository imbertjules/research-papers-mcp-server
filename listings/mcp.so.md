# mcp.so listing

Prepared copy only. Do not open https://mcp.so/submit, do not pay the $39 fee, and do not open a GitHub issue on `chatmcp/mcpso`. The paid path publishes immediately, without review. The issue path is still a public submission. Neither is allowed while this Actor is in Apify moderation.

Texte préparé uniquement. Ne pas ouvrir https://mcp.so/submit, ne pas payer les 39 $, et ne pas créer d'issue GitHub sur `chatmcp/mcpso`. Le parcours payant publie tout de suite, sans relecture. L'issue est aussi une soumission publique. Les deux sont exclus tant que cet Actor est en modération Apify.

## English

### Form: MCP Server tab

| Field | Value |
| --- | --- |
| Repository URL | `https://github.com/imbertjules/research-papers-mcp-server` |
| Name | Research MCP Server: PubMed, arXiv & ClinicalTrials |

### Form: Remote Server tab

| Field | Value |
| --- | --- |
| Remote endpoint | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| Name | Research MCP Server: PubMed, arXiv & ClinicalTrials |

Use the remote tab when the directory asks for a hosted URL. The repository tab is the source listing. They describe the same server.

### Description

MCP server for PubMed, arXiv, and ClinicalTrials.gov. Three tools return real citations: `search_pubmed` (PMID, structured abstract, authors, journal, date, DOI, MeSH terms), `search_arxiv` (arXiv id, abstract, categories, PDF link), and `search_clinical_trials` (NCT id, status, phase, sponsor, enrollment, locations). Streamable HTTP on Apify. Send `Authorization: Bearer <Apify API token>`. $0.002 per paper, preprint, or study actually returned. MIT license. Maintainer: Jules Imbert.

### Tags

`research`, `pubmed`, `arxiv`, `clinical-trials`, `science`, `citations`, `healthcare`, `mcp`

### Category

Science / Research / Healthcare

### Connection

Transport: Streamable HTTP (`POST` JSON-RPC). Not SSE.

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

Gateway form of the same Actor:

```text
https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server
```

### Logo

Repository file `icon.png`, 512×512 PNG. After this file is on the default branch, a public URL is:

```text
https://raw.githubusercontent.com/imbertjules/research-papers-mcp-server/main/icon.png
```

That URL 404s until the merge. Do not submit the listing before then if the form requires a live logo URL.

### Issue body, if the issue route is ever used later

Do not file this issue now.

```markdown
## Submit Remote MCP Server

**Server Name:** Research MCP Server: PubMed, arXiv & ClinicalTrials
**Author:** Jules Imbert (imbertjules)
**GitHub:** https://github.com/imbertjules/research-papers-mcp-server
**Homepage:** https://apify.com/capable_coach/research-papers-mcp-server
**License:** MIT
**Transport:** Streamable HTTP

### Description
Search PubMed, arXiv, and ClinicalTrials.gov from any MCP client. Tools: search_pubmed, search_arxiv, search_clinical_trials. Real citations, abstracts, MeSH terms, PDF links, and trial records.

### Endpoint
https://capable-coach--research-papers-mcp-server.apify.actor/mcp

Authorization: Bearer <Apify API token>

### Tags
research, pubmed, arxiv, clinical-trials, science, citations
```

## Français

### Formulaire : onglet MCP Server

| Champ | Valeur |
| --- | --- |
| URL du dépôt | `https://github.com/imbertjules/research-papers-mcp-server` |
| Nom | Serveur MCP recherche : PubMed, arXiv et ClinicalTrials |

### Formulaire : onglet Remote Server

| Champ | Valeur |
| --- | --- |
| Point d'accès distant | `https://capable-coach--research-papers-mcp-server.apify.actor/mcp` |
| Nom | Serveur MCP recherche : PubMed, arXiv et ClinicalTrials |

Utiliser l'onglet distant quand l'annuaire demande une URL hébergée. L'onglet dépôt décrit le code source. C'est le même serveur.

### Description

Serveur MCP pour PubMed, arXiv et ClinicalTrials.gov. Trois outils renvoient de vraies citations : `search_pubmed` (PMID, résumé structuré, auteurs, revue, date, DOI, termes MeSH), `search_arxiv` (identifiant arXiv, résumé, catégories, lien PDF) et `search_clinical_trials` (identifiant NCT, statut, phase, promoteur, effectif, lieux). Streamable HTTP sur Apify. Envoyer `Authorization: Bearer <jeton d'API Apify>`. 0,002 $ par article, prépublication ou essai réellement renvoyé. Licence MIT. Mainteneur : Jules Imbert.

### Mots-clés

`research`, `pubmed`, `arxiv`, `clinical-trials`, `science`, `citations`, `healthcare`, `mcp`

### Catégorie

Science / Recherche / Santé

### Connexion

Transport : Streamable HTTP (JSON-RPC en `POST`). Pas de SSE.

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

Même Actor via la passerelle Apify :

```text
https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server
```

### Logo

Fichier `icon.png` du dépôt, PNG 512×512. Une fois ce fichier sur la branche par défaut, l'URL publique est :

```text
https://raw.githubusercontent.com/imbertjules/research-papers-mcp-server/main/icon.png
```

Cette URL renvoie 404 avant la fusion. Ne pas soumettre la fiche avant, si le formulaire exige une URL de logo déjà en ligne.

### Corps d'issue, seulement si cette voie est utilisée plus tard

Ne pas créer cette issue maintenant.

```markdown
## Submit Remote MCP Server

**Server Name:** Serveur MCP recherche : PubMed, arXiv et ClinicalTrials
**Author:** Jules Imbert (imbertjules)
**GitHub:** https://github.com/imbertjules/research-papers-mcp-server
**Homepage:** https://apify.com/capable_coach/research-papers-mcp-server
**License:** MIT
**Transport:** Streamable HTTP

### Description
Interrogez PubMed, arXiv et ClinicalTrials.gov depuis un client MCP. Outils : search_pubmed, search_arxiv, search_clinical_trials. Citations réelles, résumés, termes MeSH, liens PDF et fiches d'essais.

### Endpoint
https://capable-coach--research-papers-mcp-server.apify.actor/mcp

Authorization: Bearer <jeton d'API Apify>

### Tags
research, pubmed, arxiv, clinical-trials, science, citations
```
