// Serialize RFPC game objects in content.js style; verify round-trip.
const fs=require("fs");
const isId=k=>/^[A-Za-z_$][\w$]*$/.test(k);
const key=k=>isId(k)?k:JSON.stringify(k);
let W=+process.env.W||150;function oneLine(o,ind){const ks=Object.keys(o);if(!ks.every(k=>typeof o[k]==="string"))return false;const t="{ "+ks.map(k=>key(k)+": "+JSON.stringify(o[k])).join(", ")+" },";return ind+t.length<=W;}
function ser(v,ind){
  const pad=" ".repeat(ind);
  if(typeof v==="string")return JSON.stringify(v);
  if(typeof v==="number"||typeof v==="boolean"||v===null)return JSON.stringify(v);
  if(Array.isArray(v)){
    if(v.every(x=>typeof x==="string")){ return "[\n"+v.map(x=>pad+"  "+JSON.stringify(x)+",\n").join("")+pad+"]";}
    return "[\n"+v.map(x=>pad+"  "+ser(x,ind+2)+",\n").join("")+pad+"]";
  }
  if(oneLine(v,ind))return "{ "+Object.keys(v).map(k=>key(k)+": "+JSON.stringify(v[k])).join(", ")+" }";
  return "{\n"+Object.keys(v).map(k=>pad+"  "+key(k)+": "+ser(v[k],ind+2)+",\n").join("")+pad+"}";
}
module.exports={ser};
if(require.main===module){
  const file=process.argv[2];const txt=fs.readFileSync(file,"utf8");
  global.window={};require(require("path").resolve(file));const c=window.RFPC_CONTENT;
  const lines=txt.split("\n");let ok=0,bad=0;
  // locate game blocks: lines "    {" .. "    }," within games array
  const gs=lines.indexOf("  games: [");const ge=lines.indexOf("  ],",gs);
  let gi=0;
  for(let i=gs;i<ge;i++){ if(lines[i]==="    {"){ let j=i; while(lines[j]!=="    },")j++;
      const orig=lines.slice(i,j+1).join("\n"); const mine="    "+ser(c.games[gi],4)+",";
      if(orig===mine)ok++; else {bad++; const a=orig.split("\n"),b=mine.split("\n");for(let k=0;k<a.length;k++)if(a[k]!==b[k]){console.log("DIFF",c.games[gi].game,k,"\n<",a[k],"\n>",b[k]);break;}}
      gi++; i=j;}}
  console.log("ok",ok,"bad",bad);
}
