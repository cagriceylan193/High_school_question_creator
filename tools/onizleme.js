// [OUT=<çıktı-klasörü>] node tools/onizleme.js <kalıp-id>  -> sekil-<id>-k1..5.svg + onizleme-<id>.html
const fs=require("fs"), R=require("path").join(__dirname,"..")+"/";
const S=require(R+'tools/_secim.js');
const {QB}=S.loadAll();
const css=fs.readFileSync(R+"style.css","utf8").split(String.fromCharCode(10)).filter(l=>/^(svg)?.fig[ .,{:]/.test(l)).join(String.fromCharCode(10));
const _root=(fs.readFileSync(R+"style.css","utf8").match(/:root\s*\{([^}]*)\}/)||[,""])[1].replace(/\/\*[\s\S]*?\*\//g,"").trim(); // sitenin :root değişkenleri (accent-soft, fig-* vb.)
const vars='svg.fig{'+_root+';--font:Roboto,Arial,sans-serif}';
const OUT=require("path").resolve(process.env.OUT||".")+"/";
const id=process.argv[2]; const tpl=QB.templates.find(t=>t.id===id);
let html='<!doctype html><meta charset=utf-8><body style="font-family:sans-serif">';
for(let k=0;k<5;k++){
  const inst=QB.generate(tpl,"gorsel|"+id,k);
  const p=QB.renderParts(inst,"tr");
  let svg=p.figure.replace(/(<svg[^>]*>)/,`$1<rect width="100%" height="100%" fill="#fff"/><style>${vars}\n${css}</style>`);
  fs.writeFileSync(`${OUT}sekil-${id}-k${k+1}.svg`,svg);
  html+=`<div style="display:inline-block;margin:8px;width:600px;vertical-align:top"><b>k${k+1}</b> <small>${p.stem}</small><br>${svg.replace("<svg ","<svg style=\"width:560px;height:auto\" ")}</div>`;
}
fs.writeFileSync(`${OUT}onizleme-${id}.html`,html);
