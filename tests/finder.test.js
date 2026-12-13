// node tests/finder.test.js
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = path.join(__dirname, "..");
const data = fs.readFileSync(dir + "/data.js", "utf8").replace(".pragma library", "");
const search = fs.readFileSync(dir + "/finder.js", "utf8").replace(".pragma library", "").replace('.import "data.js" as Data', "var Data = this;");
const ctx = {}; vm.createContext(ctx); vm.runInContext(data, ctx); vm.runInContext(search, ctx);
const s = (q, rec, tone) => vm.runInContext("search", ctx)(q, rec || [], tone || 0, 8);
let bad = 0;
function ok(c, msg) { if (!c) { bad++; console.log("FAIL", msg); } }
ok(s("rocket")[0].ch === "🚀", "rocket");
ok(s("lol")[0].ch === "😂", "alias lol");
ok(s("thumbs up")[0].ch === "👍", "thumbs up");
ok(s("heart")[0].ch === "❤️", "heart first is red heart: " + s("heart")[0].ch);
["constructor", "toString", "__proto__", "hasOwnProperty"].forEach(q => ok(Array.isArray(s(q)), "object member query " + q));
ok(s("latin small letter e with acute").some(r => r.ch === "é"), "latin e acute");
ok(s("euro").some(r => r.ch === "€"), "euro sign");
ok(s("rightwards arrow").some(r => r.ch === "→"), "arrow");
ok(s("waving hand", [], 3)[0].ch === "👋🏽", "skin tone");
ok(s("waving hand", [], 0)[0].ch === "👋", "no tone");
ok(s("")[0].ch === "😀", "empty shows smileys");
ok(s("", ["🚀"])[0].ch === "🚀", "recent first");
ok(s("hand", ["👋🏽"], 3)[0].ch === "👋🏽", "toned recent ranks first");
ok(s("zzzzqq").length === 0, "no match");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
