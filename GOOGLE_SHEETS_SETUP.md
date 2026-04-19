# Google Sheets 연동 방법

1. 구글 스프레드시트를 새로 만들고 첫 행 헤더를 아래처럼 작성합니다.
   - `createdAt | name | phone | business | message`
2. 상단 메뉴에서 **확장 프로그램 > Apps Script**를 엽니다.
3. 아래 코드를 붙여넣고 저장합니다.
4. **배포 > 새 배포 > 웹 앱**으로 배포합니다.
   - Execute as: `Me`
   - Who has access: `Anyone`
5. 발급된 웹 앱 URL을 복사합니다.
6. Vercel 프로젝트 환경변수에 아래 키로 추가합니다.
   - `GOOGLE_SHEETS_WEBHOOK_URL=<웹 앱 URL>`

## Apps Script 코드

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.createdAt || "",
    data.name || "",
    data.phone || "",
    data.business || "",
    data.message || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```
