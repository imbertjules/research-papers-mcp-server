# Title
שרת MCP למחקר: PubMed, arXiv ו-ClinicalTrials

## Short description
שרת MCP לסוכני AI (Claude, ChatGPT, Cursor): גישה ישירה למאמרי PubMed עם תקצירים ו-MeSH, פרפרינטים ב-arXiv ומחקרים קליניים ב-ClinicalTrials.gov. לסקירות ספרות, בדיקת ראיות ומודיעין תחרותי בביוטק ופארמה.

## Long description (README)

# שרת MCP למחקר: PubMed,‏ arXiv ו-ClinicalTrials.gov

מעניק לסוכן ה-AI שלכם (Claude, ChatGPT, Cursor וכל לקוח MCP) **גישה ישירה לספרות המדעית**: מאמרי PubMed עם תקציר מובנה מלא ומונחי MeSH, פרפרינטים ב-arXiv עם קישורי PDF, ומחקרים ב-ClinicalTrials.gov. מיועד לסקירות ספרות, לבדיקת ראיות, למודיעין תחרותי בפארמה ובביוטק ולעוזרי מחקר מבוססי AI.

## כלים

| כלי | מה מוחזר |
| --- | --- |
| `search_pubmed` | PMID, כותרת, תקציר (מובנה) מלא, מחברים, כתב עת, תאריך, DOI, MeSH. תחביר שאילתת PubMed מלא וטווח תאריכים. |
| `search_arxiv` | מזהה arXiv, כותרת, תקציר, מחברים, קטגוריות, תאריך, DOI, קישור PDF. מילות מפתח או תחביר שאילתת arXiv. |
| `search_clinical_trials` | מזהה NCT, כותרת, סטטוס, שלבים, מחלות, התערבויות, נותן חסות, מספר משתתפים, תאריכים, אתרים, סיכום. סינון לפי מחלה, התערבות וסטטוס. |

## דוגמאות להנחיות

- "מצא את 10 המאמרים העדכניים ביותר ב-PubMed על סמגלוטיד ותוצאים קרדיווסקולריים וסכם את הממצאים."
- "מהם הפרפרינטים החדשים ביותר ב-arXiv על הערכת retrieval-augmented generation?"
- "הצג ניסויים בשלב 3 שמגייסים משתתפים לטירזפטיד ומי נותני החסות."

## חיבור

הוסיפו את כתובת ה-URL הזו ללקוח ה-MCP, עם אסימון ה-API של Apify כ-Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

או השתמשו בשרת Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## מתארח או אירוח עצמי

- **מתארח (הכי פשוט):** השתמשו בכתובת למעלה ב-[Apify](https://apify.com/capable_coach/research-papers-mcp-server). בלי התקנה, תשלום לפי תוצאה.
- **אירוח עצמי:** המאגר הזה הוא קוד המקור המלא של Apify Actor‏ (TypeScript,‏ Streamable HTTP בנתיב `/mcp`). פרסמו אותו לחשבון Apify שלכם עם `apify push`.

### הגדרת Claude Desktop / Cursor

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

## תמחור

תשלום לפי תוצאה, ללא מנוי:

- $0.002 למאמר (PubMed או arXiv)
- $0.002 לניסוי קליני

חיפוש שמחזיר 10 מאמרים עולה $0.02.

## מקורות נתונים

רק API ציבוריים רשמיים: NCBI E-utilities (PubMed), arXiv API ו-ClinicalTrials.gov API v2. לא נדרש מפתח API.

צריכים ייצוא בכמות גדולה? ראו [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) ו-[ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

מתוחזק על ידי Jules Imbert. שאלות או רעיונות? פתחו issue במאגר הזה.
