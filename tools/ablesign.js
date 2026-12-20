// Recompute AbleSign segment times with the same formulas as RfpcKiosk.dc.html and rewrite AbleSign-URLs.md.
// Usage: node tools/ablesign.js [--write]
const fs=require("fs"),path=require("path");global.window={};require(path.resolve(__dirname,"../content.js"));const C=window.RFPC_CONTENT;
const hold=11000,breather=9000,floor=6500,box=8000,ex=720,gap=1400,intro=2600;
const readMs=t=>Math.min(22000,Math.max(box,2500+45*String(t||"").length));
const rowsTxt=rows=>(rows||[]).map(r=>[r.label,r.desc,r.name,r.body].filter(Boolean).join(" ")).join(" ");
const rundownTexts=p=>{const md=p.modes||{},km=p.keyMultiballs||{},wz=p.wizard||{},sk=p.skills||{},bt=p.button||{},tt=p.tableTips||{};
  return [rowsTxt(md.rows),(km.lead||"")+" "+rowsTxt(km.rows),(wz.name||"")+" "+(wz.body||""),(sk.lead||"")+" "+rowsTxt(sk.rows),(bt.lead||"")+" "+rowsTxt(bt.rows),(tt.proTip||"")+" "+rowsTxt(tt.rows)];};
const boxText=b=>[b.detail,b.objective,b.jackpots,b.tip].filter(Boolean).join(" ");
const spotHoldFor=ts=>intro+(ts.length?ts:[""]).reduce((a,t)=>a+2*ex+readMs(t)+gap,0)+900;
const overviewHold=p=>Math.min(30000,Math.max(hold,3000+40*((p.intro||"")+(p.bullets||[]).join(" ")).length));
const pageMs=p=>{const k=p.key;if(k==="intro"||k==="hold")return hold;if(k==="gameoverview"||(p.bullets&&!p.boxes))return overviewHold(p);
  if(k==="rundown")return spotHoldFor(rundownTexts(p));return spotHoldFor((p.boxes||[]).map(boxText));};
const base="https://chrislockerf.github.io/rfpc-kiosk/RfpcKiosk.dc.html";
const rows=[["Welcome",Math.round((C.welcome.pages.length*hold)/1000),"welcome"]];
for(const g of C.games){const ms=floor+g.pages.reduce((a,p)=>a+pageMs(p),0)+breather*(g.breathers||[]).length;rows.push([g.title,Math.round(ms/1000),g.game]);}
const total=rows.reduce((a,r)=>a+r[1],0);
const md=`# RFPC Kiosk — AbleSign URLs\n\nBase URL: ${base}\nEach URL starts the loop on that machine's "On The Floor" page and plays through to (not including) the next machine's floor page.\n\n| Machine | Segment length | URL |\n|---|---|---|\n`+rows.map(r=>`| ${r[0]} | ${r[1]}s | ${base}?start=${r[2]} |`).join("\n")+`\n\nFull loop (Welcome + all 8, no param): ${total}s — ${base}\n`;
if(require.main===module&&process.argv.includes("--write"))fs.writeFileSync(path.resolve(__dirname,"../AbleSign-URLs.md"),md);
if(require.main===module)console.log(rows.map(r=>r[2]+" "+r[1]+"s").join("\n")+"\ntotal "+total+"s");
module.exports={pageMs};
