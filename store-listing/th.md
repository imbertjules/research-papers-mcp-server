# Title
Research MCP Server: PubMed, arXiv และ ClinicalTrials.gov

## Short description
เซิร์ฟเวอร์ MCP สำหรับเอเจนต์ AI (Claude, ChatGPT, Cursor) เข้าถึง PubMed พร้อมบทคัดย่อและ MeSH, พรีพรินต์ arXiv และการทดลองทางคลินิกจาก ClinicalTrials.gov เหมาะสำหรับทบทวนวรรณกรรม ตรวจหลักฐาน และวิเคราะห์คู่แข่งในไบโอเทค

## Long description (README)

# Research MCP Server: PubMed, arXiv และ ClinicalTrials.gov

มอบ**การเข้าถึงวรรณกรรมวิทยาศาสตร์โดยตรง**ให้เอเจนต์ AI (Claude, ChatGPT, Cursor และไคลเอนต์ MCP ใดก็ได้): บทความ PubMed (บทคัดย่อแบบมีโครงสร้างและคำศัพท์ MeSH), พรีพรินต์ arXiv (ลิงก์ PDF), และการศึกษาจาก ClinicalTrials.gov ออกแบบสำหรับการทบทวนวรรณกรรม ตรวจสอบหลักฐาน ข่าวกรองคู่แข่งด้านเภสัชและไบโอเทค และผู้ช่วยวิจัยด้วย AI

## Tools

| Tool | สิ่งที่ส่งคืน |
| --- | --- |
| `search_pubmed` | PMID, ชื่อเรื่อง, บทคัดย่อ (มีโครงสร้าง) แบบเต็ม, ผู้แต่ง, วารสาร, วันที่, DOI, MeSH รองรับไวยากรณ์คิวรี PubMed และช่วงวันที่ |
| `search_arxiv` | arXiv id, ชื่อเรื่อง, บทคัดย่อ, ผู้แต่ง, หมวดหมู่, วันที่, DOI, ลิงก์ PDF คำสำคัญหรือไวยากรณ์คิวรี arXiv |
| `search_clinical_trials` | NCT id, ชื่อเรื่อง, สถานะ, เฟส, โรค/ภาวะ, การแทรกแซง, ผู้สนับสนุน, จำนวนผู้ลงทะเบียน, วันที่, สถานที่, สรุป กรองตามโรค การแทรกแซง สถานะ |

## Example prompts

- "ค้นหา PubMed 10 บทความล่าสุดเรื่องเซมากลูไทด์กับผลทางหัวใจและหลอดเลือด แล้วสรุปผลการศึกษา"
- "พรีพรินต์ arXiv ล่าสุดเรื่องการประเมิน retrieval-augmented generation มีอะไรบ้าง?"
- "แสดงรายการการทดลองเฟส 3 ที่กำลังรับสมัครเรื่อง tirzepatide พร้อมผู้สนับสนุน"

## Connect

เพิ่ม URL นี้ในไคลเอนต์ MCP ของคุณ โดยใช้โทเค็น Apify API เป็น Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

หรือใช้เซิร์ฟเวอร์ Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **โฮสต์ (ง่ายสุด):** ใช้ URL ด้านบนบน [Apify](https://apify.com/capable_coach/research-papers-mcp-server) ไม่ต้องติดตั้ง จ่ายต่อผลลัพธ์
- **โฮสต์เอง:** รีโพนี้เป็นซอร์สเต็มของ Apify Actor (TypeScript, Streamable HTTP ที่ `/mcp`) ดีพลอยไปยังบัญชี Apify ของคุณด้วย `apify push`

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

จ่ายต่อผลลัพธ์ ไม่มีสมาชิกรายเดือน:

- $0.002 ต่อบทความ (PubMed หรือ arXiv)
- $0.002 ต่อการทดลองทางคลินิก

การค้นหาที่คืน 10 บทความใช้ $0.02

## Data sources

ใช้เฉพาะ API สาธารณะอย่างเป็นทางการ: NCBI E-utilities (PubMed), arXiv API และ ClinicalTrials.gov API v2 ไม่ต้องใช้ API key

ต้องการส่งออกจำนวนมาก? ดู [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) และ [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper)

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
