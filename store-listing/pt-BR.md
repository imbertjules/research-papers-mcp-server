# Title
Servidor MCP de pesquisa: PubMed, arXiv e ClinicalTrials

## Short description
Servidor MCP que oferece a agentes de IA artigos do PubMed com resumos, pré-prints do arXiv e estudos do ClinicalTrials.gov.

## Long description (README)

# Servidor MCP de pesquisa: PubMed, arXiv e ClinicalTrials.gov

Dê ao seu agente de IA (Claude, ChatGPT, Cursor ou qualquer cliente MCP) **acesso direto à literatura científica**: artigos do PubMed com resumos completos e termos MeSH, preprints do arXiv com links para PDF e estudos do ClinicalTrials.gov. Feito para revisões de literatura, verificação de evidências, inteligência competitiva em farma e biotech, e assistentes de pesquisa com IA.

## Ferramentas

| Ferramenta | O que retorna |
| --- | --- |
| `search_pubmed` | PMID, título, resumo completo (estruturado), autores, periódico, data, DOI, termos MeSH. Sintaxe completa de consulta do PubMed e intervalo de datas. |
| `search_arxiv` | ID do arXiv, título, resumo, autores, categorias, data, DOI, link do PDF. Palavras-chave ou sintaxe de consulta do arXiv. |
| `search_clinical_trials` | ID NCT, título, status, fases, condições, intervenções, patrocinador, recrutamento, datas, locais, resumo. Filtre por condição, intervenção e status. |

## Exemplos de prompts

- «Encontre os 10 artigos mais recentes do PubMed sobre semaglutida e desfechos cardiovasculares e resuma as conclusões.»
- «Quais são os preprints mais recentes do arXiv sobre a avaliação de geração aumentada por recuperação?»
- «Liste ensaios em fase 3 em recrutamento para tirzepatida e quem os patrocina.»

## Conexão

Adicione esta URL ao seu cliente MCP, com seu token da API Apify como Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ou use o servidor MCP da Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hospedado ou na sua conta

- **Hospedado (mais fácil):** use a URL acima no [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nada para instalar; pague por resultado.
- **Na sua conta:** este repositório é o código-fonte completo do Actor da Apify (TypeScript, Streamable HTTP em `/mcp`). Publique na sua conta Apify com `apify push`.

### Configuração Claude Desktop / Cursor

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

## Preços

Pague por resultado, sem assinatura:

- $0.002 por artigo (PubMed ou arXiv)
- $0.002 por ensaio clínico

Uma busca que retorne 10 artigos custa $0.02.

## Fontes de dados

Somente APIs públicas oficiais: NCBI E-utilities (PubMed), API do arXiv e API ClinicalTrials.gov v2. Não é necessária chave de API.

Precisa de exportações em massa? Veja [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) e [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Mantido por Jules Imbert. Dúvidas ou ideias? Abra uma issue neste repositório.
