# Title
Research MCP 서버: PubMed, arXiv, ClinicalTrials.gov

## Short description
Claude, ChatGPT, Cursor 등 AI 에이전트용 MCP 서버. PubMed 논문(초록·MeSH), arXiv 프리프린트, ClinicalTrials.gov 임상시험에 바로 접근. 문헌 검토, 근거 확인, 바이오·제약 경쟁 분석에 적합합니다.

## Long description (README)

# Research MCP 서버: PubMed, arXiv, ClinicalTrials.gov

AI 에이전트(Claude, ChatGPT, Cursor 및 모든 MCP 클라이언트)에 **과학 문헌 직접 접근**을 제공합니다. PubMed 논문(구조화된 전체 초록 및 MeSH), arXiv 프리프린트(PDF 링크), ClinicalTrials.gov 시험 정보. 문헌 검토, 근거 확인, 바이오·제약 경쟁 인텔리전스, AI 리서치 어시스턴트를 위해 만들었습니다.

## Tools

| Tool | 반환 내용 |
| --- | --- |
| `search_pubmed` | PMID, 제목, 전체(구조화) 초록, 저자, 저널, 날짜, DOI, MeSH. PubMed 쿼리 구문 및 날짜 범위 지원. |
| `search_arxiv` | arXiv ID, 제목, 초록, 저자, 카테고리, 날짜, DOI, PDF 링크. 키워드 또는 arXiv 쿼리 구문. |
| `search_clinical_trials` | NCT ID, 제목, 상태, 단계, 질환, 중재, 스폰서, 등록 수, 날짜, 위치, 요약. 질환·중재·상태로 필터. |

## Example prompts

- 「세마글루타이드와 심혈관 결과에 관한 PubMed 최신 논문 10편을 찾아 요약해 줘.」
- 「검색 증강 생성(RAG) 평가 관련 arXiv 최신 프리프린트는 뭐가 있어?」
- 「티르제파타이드 모집 중인 3상 시험과 스폰서 목록을 알려 줘.」

## Connect

MCP 클라이언트에 아래 URL을 추가하고 Apify API 토큰을 Bearer 토큰으로 설정하세요.

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

또는 Apify MCP 서버: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **호스팅(가장 쉬움):** [Apify](https://apify.com/capable_coach/research-papers-mcp-server)에서 위 URL 사용. 설치 없음, 결과당 과금.
- **셀프 호스팅:** 이 저장소가 Apify Actor 전체 소스(TypeScript, `/mcp`의 Streamable HTTP). `apify push`로 자신의 Apify 계정에 배포.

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

결과당 과금, 구독 없음:

- PubMed 또는 arXiv 논문당 $0.002
- 임상시험당 $0.002

논문 10건이 나오는 검색은 $0.02.

## Data sources

공식 공개 API만 사용: NCBI E-utilities(PubMed), arXiv API, ClinicalTrials.gov API v2. API 키 불필요.

대량 내보내기가 필요하면 [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper), [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper)를 참고하세요.

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
