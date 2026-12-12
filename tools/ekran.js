// node tools/ekran.js <onizleme.html> <cikti.png> [playwright-yolu]  (playwright-yolu verilmezse require("playwright"))
const {chromium}=require(process.argv[4]||"playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1320,height:700}});
await p.goto('file:///'+process.argv[2]);await p.screenshot({path:process.argv[3],fullPage:true});await b.close();})();
