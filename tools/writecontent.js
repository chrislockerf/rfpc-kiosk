// Write welcome, games and breatherPool from a JSON file back into content.js, in content.js's own style.
// Usage: W=150 node tools/writecontent.js synced.json content.js   (add --check to only verify round-trip)
const fs = require("fs"); const { ser } = require("./ser.js");
const [src, file, flag] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(src, "utf8"));
let lines = fs.readFileSync(file, "utf8").split("\n");
function block(name) { // top-level "  name: {" or "  name: [" ... matching "  }," / "  ],"
  const s = lines.findIndex(l => l === "  " + name + ": {" || l === "  " + name + ": [");
  if (s < 0) throw new Error("no block " + name);
  const close = lines[s].endsWith("{") ? "  }," : "  ],"; const e = lines.indexOf(close, s);
  return [s, e];
}
let report = [];
{ // games: replace each "    {" .. "    }," block in place, keeping the comment banners between them
  const [s, e] = block("games"); let gi = 0, changed = 0;
  for (let i = s; i < e; i++) {
    if (lines[i] !== "    {") continue;
    let j = i; while (lines[j] !== "    },") j++;
    const mine = ("    " + ser(data.games[gi], 4) + ",").split("\n");
    if (lines.slice(i, j + 1).join("\n") !== mine.join("\n")) { changed++; if (flag !== "--check") { lines.splice(i, j - i + 1, ...mine); j = i + mine.length - 1; } }
    gi++; i = j;
  }
  if (gi !== data.games.length) throw new Error("game count mismatch " + gi + " vs " + data.games.length);
  report.push("games " + changed + " changed");
}
for (const name of ["welcome", "breatherPool"]) {
  const [s, e] = block(name);
  const body = name === "games" ? ser(data[name], 2) : JSON.stringify(data[name], null, 2).replace(/\n/g, "\n  ");
  const mine = ("  " + name + ": " + body + ",").split("\n");
  const orig = lines.slice(s, e + 1);
  report.push(name + (orig.join("\n") === mine.join("\n") ? " same" : " changed"));
  if (flag !== "--check") lines.splice(s, e - s + 1, ...mine);
}
if (flag !== "--check") fs.writeFileSync(file, lines.join("\n"));
console.log(report.join(", "));
