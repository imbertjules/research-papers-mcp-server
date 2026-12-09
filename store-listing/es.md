# Title
Servidor MCP de investigación: PubMed, arXiv y ClinicalTrials

## Short description
Servidor MCP que da a los agentes de IA artículos de PubMed con resúmenes, preprints de arXiv y estudios de ClinicalTrials.gov.

## Long description (README)

# Servidor MCP de investigación: PubMed, arXiv y ClinicalTrials.gov

Ofrece a tu agente de IA (Claude, ChatGPT, Cursor o cualquier cliente MCP) **acceso directo a la literatura científica**: artículos de PubMed con resúmenes completos y términos MeSH, preprints de arXiv con enlaces PDF y estudios de ClinicalTrials.gov. Pensado para revisiones bibliográficas, comprobación de la evidencia, inteligencia competitiva en la industria farmacéutica y la biotecnología, y asistentes de investigación con IA.

## Herramientas

| Herramienta | Qué devuelve |
| --- | --- |
| `search_pubmed` | PMID, título, resumen completo (estructurado), autores, revista, fecha, DOI, términos MeSH. Sintaxis completa de consultas PubMed e intervalo de fechas. |
| `search_arxiv` | ID de arXiv, título, resumen, autores, categorías, fecha, DOI, enlace PDF. Palabras clave o sintaxis de consulta de arXiv. |
| `search_clinical_trials` | ID NCT, título, estado, fases, afecciones, intervenciones, promotor, inscripción, fechas, ubicaciones, resumen. Filtros por afección, intervención y estado. |

## Ejemplos de prompts

- «Busca los 10 artículos más recientes de PubMed sobre semaglutida y resultados cardiovasculares y resume los hallazgos.»
- «¿Cuáles son los preprints más nuevos de arXiv sobre la evaluación de la generación aumentada por recuperación (RAG)?»
- «Lista los ensayos en fase 3 en reclutamiento para tirzepatida e indica quién los patrocina.»

## Conexión

Añade esta URL a tu cliente MCP, con tu token de API de Apify como Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

O usa el servidor MCP de Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Alojado o autohospedado

- **Alojado (más fácil):** usa la URL anterior en [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Sin instalación; pago por resultado.
- **Autohospedado:** este repositorio contiene el código fuente completo del Actor de Apify (TypeScript, Streamable HTTP en `/mcp`). Despliégalo en tu cuenta de Apify con `apify push`.

### Configuración Claude Desktop / Cursor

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

## Precios

Pago por resultado, sin suscripción:

- $0.002 por artículo (PubMed o arXiv)
- $0.002 por ensayo clínico

Una búsqueda que devuelve 10 artículos cuesta $0.02.

## Fuentes de datos

Solo APIs públicas oficiales: NCBI E-utilities (PubMed), la API de arXiv y la API ClinicalTrials.gov v2. No se necesita clave API.

¿Necesitas exportaciones masivas? Consulta [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) y [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Mantenido por Jules Imbert. ¿Preguntas o ideas? Abre un issue en este repositorio.
