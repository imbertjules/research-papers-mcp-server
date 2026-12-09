# Title
Research MCP Server: PubMed, arXiv ו-ClinicalTrials.gov

## Short description
שרת MCP לסוכני AI (Claude, ChatGPT, Cursor): גישה ישירה למאמרי PubMed עם תקצירים ו-MeSH, פרפרינטים ב-arXiv ומחקרים קליניים ב-ClinicalTrials.gov. לסקירות ספרות, בדיקת ראיות ומודיעין תחרותי בביוטק ופארמה.

## Long description (README)

# Research MCP Server: PubMed, arXiv ו-ClinicalTrials.gov

מעניק לסוכן ה-AI שלך (Claude, ChatGPT, Cursor וכל לקוח MCP) **גישה ישירה לספרות המדעית**: מאמרי PubMed (תקציר מובנה מלא ומונחי MeSH), פרפרינטים ב-arXiv (קישורי PDF) ומחקרים ב-ClinicalTrials.gov. מיועד לסקירות ספרות, בדיקת ראיות, מודיעין תחרותי בפארמה ובביוטק ולעוזרי מחקר מבוססי AI.

## Tools

| Tool | מה מוחזר |
| --- | --- |
| `search_pubmed` | PMID, כותרת, תקציר (מובנה) מלא, מחברים, כתב עת, תאריך, DOI, MeSH. תחביר שאילתת PubMed מלא וטווח תאריכים. |
| `search_arxiv` | מזהה arXiv, כותרת, תקציר, מחברים, קטגוריות, תאריך, DOI, קישור PDF. מילות מפתח או תחביר שאילתת arXiv. |
| `search_clinical_trials` | מזהה NCT, כותרת, סטטוס, שלבים, מצבים, התערבויות, נותן חסות, גיוס, תאריכים, מיקומים, סיכום. סינון לפי מצב, התערבות, סטטוס. |

## Example prompts

- "מצא את 10 המאמרים העדכניים ביותר ב-PubMed על סמגלוטיד ותוצאות קרדיווסקולריות וסכם את הממצאים."
- "מהם פרפרינטי arXiv החדשים ביותר על הערכת retrieval-augmented generation?"
- "הצג ניסויים בשלב 3 שמגייסים משתתפים לטירזפטיד ומי נותני החסות."

## Connect

הוסיפו את כתובת ה-URL הזו ללקוח ה-MCP שלכם, עם אסימון Apify API כ-Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

או השתמשו בשרת Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **מתארח (הכי פשוט):** השתמשו ב-URL למעלה ב-[Apify](https://apify.com/capable_coach/research-papers-mcp-server). ללא התקנה, תשלום לפי תוצאה.
- **אירוח עצמי:** מאגר זה הוא קוד המקור המלא של Apify Actor (TypeScript, Streamable HTTP ב-`/mcp`). פרסו לחשבון Apify שלכם עם `apify push`.

### Claude Desktop / Cursor config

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

## Pricing

תשלום לפי תוצאה, ללא מנוי:

- $0.002 למאמר (PubMed או arXiv)
- $0.002 לניסוי קליני

חיפוש שמחזיר 10 מאמרים עולה $0.02.

## Data sources

רק API ציבוריים רשמיים: NCBI E-utilities (PubMed), arXiv API ו-ClinicalTrials.gov API v2. לא נדרש מפתח API.

צריכים ייצוא בכמות גדולה? ראו [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) ו-[ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
