const logo = Buffer.from(await Bun.file(import.meta.dir + "/logo.jpg").arrayBuffer()).toString("base64");
const html = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>قالب مراسلات - وكالة الأنباء الحقوق العراقية</title>
<style>
body{margin:0;background:#ddd;color:#111;font-family:Tahoma,Arial,sans-serif;line-height:1.9}
.page{background:#fff;box-sizing:border-box;width:min(210mm,100%);min-height:297mm;margin:12px auto;padding:8vw 7vw;display:flex;flex-direction:column}
.logo{width:35mm;align-self:center}
h1{text-align:center;margin:0;font-size:1.5rem}
.c{text-align:center}
hr{width:100%;border:0;border-top:2px solid #111}
[contenteditable]{outline:none;border-bottom:1px dashed #aaa;min-width:8em;display:inline-block}
.body{display:block;min-height:40vh;border:1px dashed #aaa;padding:8px;margin:12px 0}
.sign{align-self:flex-end;text-align:center;margin-top:auto}
button{display:block;margin:12px auto;padding:10px 24px;font-size:1rem}
@media print{@page{size:A4;margin:0}body{background:#fff}.page{margin:0;width:210mm;padding:20mm}button{display:none}[contenteditable],.body{border:0}.body{min-height:30vh}}
</style></head><body>
<button onclick="print()">طباعة / حفظ PDF</button>
<div class="page">
<img class="logo" alt="شعار الوكالة" src="data:image/jpeg;base64,${logo}">
<h1>وكالة الأنباء الحقوق العراقية</h1>
<div class="c">العنوان: <span contenteditable></span> | رقم التواصل: <span contenteditable></span></div>
<hr>
<div>العدد: <span contenteditable></span></div>
<div>التاريخ: <span contenteditable></span></div>
<div>إلى / <span contenteditable></span></div>
<div>الموضوع / <span contenteditable></span></div>
<p>تحية طيبة،</p>
<div class="body" contenteditable></div>
<p>مع التقدير.</p>
<div class="sign">التوقيع: ....................<br>الاسم: <span contenteditable></span><br><b>مدير العلاقات العامة</b></div>
</div></body></html>`;

Bun.serve({
  port: Number(Bun.env.PORT) || 3000,
  fetch: () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } }),
});
