# Title
Исследовательский MCP‑сервер: PubMed, arXiv и ClinicalTrials

## Short description
MCP‑сервер, который даёт ИИ‑агентам статьи PubMed с аннотациями, препринты arXiv и исследования ClinicalTrials.gov.

## Long description (README)

# Исследовательский MCP‑сервер: PubMed, arXiv и ClinicalTrials.gov

Дайте ИИ-агенту (Claude, ChatGPT, Cursor или любому MCP-клиенту) **прямой доступ к научной литературе**: статьи PubMed с полными аннотациями и терминами MeSH, препринты arXiv со ссылками на PDF и исследования ClinicalTrials.gov. Подходит для обзоров литературы, проверки доказательной базы, конкурентной разведки в фарме и биотехе и для исследовательских ассистентов на базе ИИ.

## Инструменты

| Инструмент | Что возвращает |
| --- | --- |
| `search_pubmed` | PMID, название, полная (структурированная) аннотация, авторы, журнал, дата, DOI, термины MeSH. Полный синтаксис запросов PubMed и диапазон дат. |
| `search_arxiv` | ID arXiv, название, аннотация, авторы, категории, дата, DOI, ссылка на PDF. Ключевые слова или синтаксис запросов arXiv. |
| `search_clinical_trials` | ID NCT, название, статус, фазы, заболевания, вмешательства, спонсор, набор, даты, площадки, краткое описание. Фильтры по заболеванию, вмешательству и статусу. |

## Примеры запросов

- «Найди 10 последних статей PubMed о семаглутиде и сердечно‑сосудистых исходах и кратко изложи выводы.»
- «Какие самые новые препринты на arXiv об оценке retrieval-augmented generation?»
- «Перечисли исследования фазы 3 по тирзепатиду, в которые идёт набор, и укажи спонсоров.»

## Подключение

Добавьте этот URL в MCP-клиент, указав токен Apify API как Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Или используйте MCP-сервер Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Облако или свой хостинг

- **Облако (проще всего):** используйте URL выше на [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Ничего устанавливать не нужно, оплата за результат.
- **Свой хостинг:** этот репозиторий — полный исходный код Actor Apify (TypeScript, Streamable HTTP на `/mcp`). Разверните в своём аккаунте Apify командой `apify push`.

### Конфигурация Claude Desktop / Cursor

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

## Цены

Оплата за результат, без подписки:

- $0.002 за статью (PubMed или arXiv)
- $0.002 за клиническое исследование

Поиск, который вернул 10 статей, стоит $0.02.

## Источники данных

Только официальные публичные API: NCBI E-utilities (PubMed), API arXiv и API ClinicalTrials.gov v2. Ключ API не требуется.

Нужны массовые выгрузки? См. [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) и [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Проект ведёт Jules Imbert. Вопросы или идеи? Откройте issue в этом репозитории.
