// Googleスプレッドシートの拡張機能 > Apps Script に貼り付けて、
// ウェブアプリとして公開してください（実行: 自分 / アクセス: 全員）。
// 公開URLを config.js の APPS_SCRIPT_URL に入れてください。

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('log')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('log');
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(data.at), data.app]);
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('log');
  const counts = {};
  if (sheet) {
    const now = new Date();
    const rows = sheet.getDataRange().getValues();
    rows.forEach(function (row) {
      const d = new Date(row[0]);
      if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
        counts[row[1]] = (counts[row[1]] || 0) + 1;
      }
    });
  }
  const ranking = Object.keys(counts)
    .map(function (app) { return {app: app, count: counts[app]}; })
    .sort(function (a, b) { return b.count - a.count; });
  return ContentService
    .createTextOutput(JSON.stringify(ranking))
    .setMimeType(ContentService.MimeType.JSON);
}
