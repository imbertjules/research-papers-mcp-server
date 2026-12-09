# Title
เซิร์ฟเวอร์ MCP สำหรับงานวิจัย: PubMed, arXiv และ ClinicalTrials

## Short description
เซิร์ฟเวอร์ MCP สำหรับเอเจนต์ AI (Claude, ChatGPT, Cursor) เข้าถึง PubMed พร้อมบทคัดย่อและ MeSH, พรีพรินต์ arXiv และการทดลองทางคลินิกจาก ClinicalTrials.gov เหมาะสำหรับทบทวนวรรณกรรม ตรวจหลักฐาน และวิเคราะห์คู่แข่งในไบโอเทค

## Long description (README)

# เซิร์ฟเวอร์ MCP สำหรับงานวิจัย: PubMed, arXiv และ ClinicalTrials.gov

มอบ**การเข้าถึงวรรณกรรมวิทยาศาสตร์โดยตรง**ให้เอเจนต์ AI (Claude, ChatGPT, Cursor และไคลเอนต์ MCP ใดก็ได้): บทความ PubMed (บทคัดย่อแบบมีโครงสร้างฉบับเต็มและคำศัพท์ MeSH), พรีพรินต์ arXiv (ลิงก์ PDF) และการศึกษาจาก ClinicalTrials.gov ออกแบบมาสำหรับการทบทวนวรรณกรรม การตรวจหลักฐาน การวิเคราะห์คู่แข่งด้านเภสัชและไบโอเทค และผู้ช่วยวิจัยด้วย AI

## เครื่องมือ

| เครื่องมือ | สิ่งที่ส่งคืน |
| --- | --- |
| `search_pubmed` | PMID, ชื่อเรื่อง, บทคัดย่อ (มีโครงสร้าง) แบบเต็ม, ผู้แต่ง, วารสาร, วันที่, DOI, MeSH รองรับไวยากรณ์คิวรี PubMed และช่วงวันที่ |
| `search_arxiv` | arXiv id, ชื่อเรื่อง, บทคัดย่อ, ผู้แต่ง, หมวดหมู่, วันที่, DOI, ลิงก์ PDF คำสำคัญหรือไวยากรณ์คิวรี arXiv |
| `search_clinical_trials` | NCT id, ชื่อเรื่อง, สถานะ, เฟส, โรค/ภาวะ, การแทรกแซง, ผู้สนับสนุน, จำนวนผู้ลงทะเบียน, วันที่, สถานที่, สรุป กรองตามโรค การแทรกแซง สถานะ |

## ตัวอย่างพรอมต์

- "ค้นหาบทความ PubMed 10 เรื่องล่าสุดเกี่ยวกับเซมากลูไทด์กับผลลัพธ์ทางหัวใจและหลอดเลือด แล้วสรุปผลการศึกษา"
- "พรีพรินต์ arXiv ล่าสุดเกี่ยวกับการประเมิน retrieval-augmented generation มีอะไรบ้าง?"
- "แสดงรายการการทดลองเฟส 3 ที่กำลังรับอาสาสมัครสำหรับทิร์เซพาไทด์ พร้อมผู้สนับสนุน"

## การเชื่อมต่อ

เพิ่ม URL นี้ในไคลเอนต์ MCP ของคุณ โดยใช้โทเค็น Apify API เป็น Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

หรือใช้เซิร์ฟเวอร์ Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## โฮสต์หรือโฮสต์เอง

- **โฮสต์ (ง่ายสุด):** ใช้ URL ด้านบนใน [Apify](https://apify.com/capable_coach/research-papers-mcp-server) ไม่ต้องติดตั้ง จ่ายตามผลลัพธ์
- **โฮสต์เอง:** ที่เก็บซอร์สนี้คือซอร์สโค้ดทั้งหมดของ Apify Actor (TypeScript, Streamable HTTP ที่ `/mcp`) ดีพลอยไปยังบัญชี Apify ของคุณด้วย `apify push`

### การตั้งค่า Claude Desktop / Cursor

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

## ราคา

จ่ายตามผลลัพธ์ ไม่มีค่าสมาชิก:

- $0.002 ต่อบทความ (PubMed หรือ arXiv)
- $0.002 ต่อการทดลองทางคลินิก

การค้นหาที่ได้บทความ 10 เรื่องมีค่าใช้จ่าย $0.02

## แหล่งข้อมูล

ใช้เฉพาะ API สาธารณะอย่างเป็นทางการ: NCBI E-utilities (PubMed), arXiv API และ ClinicalTrials.gov API v2 ไม่ต้องใช้ API key

ต้องการส่งออกจำนวนมาก? ดู [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) และ [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper)

ดูแลโดย Jules Imbert หากมีคำถามหรือไอเดีย ให้เปิด issue ในที่เก็บซอร์สนี้
