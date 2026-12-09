# Title
Servidor MCP de investigação: PubMed, arXiv e ClinicalTrials

## Short description
Servidor MCP que dá aos agentes de IA artigos PubMed com resumos, pré-publicações arXiv e estudos ClinicalTrials.gov.

## Long description (README)

# Servidor MCP de investigação: PubMed, arXiv e ClinicalTrials.gov

Dê ao seu agente de IA (Claude, ChatGPT, Cursor ou qualquer cliente MCP) **acesso direto à literatura científica**: artigos PubMed com resumos completos e termos MeSH, preprints arXiv com ligações PDF e estudos ClinicalTrials.gov. Pensado para revisões da literatura, verificação de evidências, inteligência competitiva na indústria farmacêutica e na biotecnologia, e assistentes de investigação com IA.

## Ferramentas

| Ferramenta | O que devolve |
| --- | --- |
| `search_pubmed` | PMID, título, resumo completo (estruturado), autores, revista, data, DOI, termos MeSH. Sintaxe completa de consultas PubMed e intervalo de datas. |
| `search_arxiv` | ID arXiv, título, resumo, autores, categorias, data, DOI, ligação PDF. Palavras-chave ou sintaxe de consulta arXiv. |
| `search_clinical_trials` | ID NCT, título, estado, fases, condições, intervenções, patrocinador, recrutamento, datas, localizações, resumo. Filtro por condição, intervenção e estado. |

## Exemplos de pedidos

- «Encontra os 10 artigos PubMed mais recentes sobre semaglutida e desfechos cardiovasculares e resume as conclusões.»
- «Quais são os preprints arXiv mais recentes sobre a avaliação da geração aumentada por recuperação?»
- «Lista ensaios em fase 3 em recrutamento para tirzepatida e quem os patrocina.»

## Ligação

Adicione este URL ao seu cliente MCP, com o seu token da API Apify como Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ou use o servidor MCP da Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Alojado ou autoalojado

- **Alojado (mais simples):** use o URL acima em [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nada a instalar; pague por resultado.
- **Autoalojado:** este repositório é o código-fonte completo do Actor Apify (TypeScript, Streamable HTTP em `/mcp`). Publique-o na sua conta Apify com `apify push`.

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

Pagamento por resultado, sem subscrição:

- $0.002 por artigo (PubMed ou arXiv)
- $0.002 por ensaio clínico

Uma pesquisa que devolva 10 artigos custa $0.02.

## Fontes de dados

Apenas APIs públicas oficiais: NCBI E-utilities (PubMed), API arXiv e API ClinicalTrials.gov v2. Não é necessária chave de API.

Precisa de exportações em massa? Veja [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) e [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Mantido por Jules Imbert. Questões ou ideias? Abra um issue neste repositório.
