// Googleスプレッドシートの拡張機能 > Apps Script に貼り付けて、
// ウェブアプリとして公開してください（実行: 自分 / アクセス: 全員）。
// 公開URLを config.js の APPS_SCRIPT_URL に入れてください。
// 記録するのはアプリ名と日時だけです。生徒個人は特定しません。

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('log')
      || SpreadsheetApp.getActiveSpreadsheet().insertSheet('log');
    const data = JSON.parse(e.postData.contents);
    const app = String(data.app || '').slice(0, 100);
    if (!app) return ContentService.createTextOutput('ignored');
    const at = new Date(data.at);
    sheet.appendRow([isNaN(at) ? new Date() : at, app]);
  return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('log');
  const counts = {};
  const match = /^(\d{4})-(\d{2})$/.exec((e && e.parameter && e.parameter.month) || '');
  const now = new Date();
  const year = match ? Number(match[1]) : now.getFullYear();
  const month = match ? Number(match[2]) - 1 : now.getMonth();
  if (sheet) {
    sheet.getDataRange().getValues().forEach(function (row) {
      const d = new Date(row[0]);
      if (!isNaN(d) && d.getFullYear() === year && d.getMonth() === month && row[1]) {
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
