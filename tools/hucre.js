// node tools/hucre.js  -> sınıf×konu×zorluk×biçim kalıp sayıları ve 10'a tamamlama açığı (hedef: her kova ≥10)
const path=require("path");const S=require(path.join(__dirname,"_secim.js"));const {QB}=S.loadAll();
const T=QB.templates.filter(t=>t.subject==="fizik");
const fmt=t=>(t.type||(t.statements?"s":t.items?"o":t.changes?"c":t.parts?"yazili":t.bank?"k":"mc"))==="yazili"||t.type==="open"?"acik":"test";
const cell={};
for(const t of T){const k=[t.grade,t.topic||"-",t.level||1,fmt(t)].join("|");cell[k]=(cell[k]||0)+1;}
const topics={};for(const t of T){const k=t.grade+"|"+(t.topic||"-");topics[k]=1;}
let need10=0,need6=0,rows=[],low=0,cells=0,needAcik=0,acikLow=0;
for(const gt of Object.keys(topics).sort()){
  const c=l=>cell[gt+"|"+l+"|test"]||0;const a=[1,2,3].reduce((s,l)=>s+(cell[gt+"|"+l+"|acik"]||0),0);
  const L=[c(1),c(2),c(3)];
  L.forEach(n=>{cells++;if(n<10){low++;need10+=10-n;} if(n<6)need6+=6-n;});
  if(a<10){acikLow++;needAcik+=10-a;}
  rows.push(gt.padEnd(28)+" kolay/orta/zor test: "+L.join("/")+"  açık uçlu: "+a);
}
console.log("fizik kalıp:",T.length,"| sınıf-konu:",Object.keys(topics).length);
console.log(rows.join("\n"));
console.log(`test hücresi (sınıf×konu×zorluk): ${cells}, 10'un altında: ${low}, 10'a tamamlamak için +${need10} kalıp; 6'ya tamamlamak için +${need6}`);
console.log(`açık uçlu: ${acikLow} sınıf-konuda 10'un altında, 10'a tamamlamak için +${needAcik}`);
console.log(`HEDEF (kullanıcı, 6 Ara): kolay/orta/zor test + açık uçlu her biri ≥10 → toplam +${need10+needAcik} kalıp`);
