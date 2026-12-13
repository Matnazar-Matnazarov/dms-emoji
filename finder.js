.pragma library
.import "data.js" as Data

// Tokenised search over the emoji and symbol table. Every query word has to match the start
// of a word in the name or group, or sit inside the name. Recent picks float to the top.

var ALIASES = {
    lol: "face with tears of joy", rofl: "rolling on the floor laughing", ok: "ok hand", thumbs: "thumbs up",
    heart: "red heart", fire: "fire", lit: "fire", cry: "loudly crying face", sad: "crying face", smile: "smiling face with smiling eyes",
    thanks: "folded hands", pray: "folded hands", cool: "smiling face with sunglasses", party: "party popper", ship: "rocket",
    shrug: "person shrugging", facepalm: "person facepalming", eyes: "eyes", yes: "check mark button", no: "cross mark",
    "100": "hundred points", poop: "pile of poo", skull: "skull", clap: "clapping hands", tada: "party popper"
};

var rows = Data.DATA;
var index = null;

function build() {
    if (index) return;
    index = rows.map(function (r, i) {
        var hay = (r[1] + " " + r[2]).toLowerCase();
        return { i: i, hay: hay, words: hay.split(/[^a-z0-9]+/).filter(Boolean) };
    });
}

function score(entry, tokens, row) {
    var total = 0;
    for (var t = 0; t < tokens.length; t++) {
        var tok = tokens[t], best = 0;
        for (var w = 0; w < entry.words.length; w++) {
            var word = entry.words[w];
            if (word === tok) { best = 4; break; }
            if (word.indexOf(tok) === 0) best = Math.max(best, 3);
        }
        if (!best && entry.hay.indexOf(tok) >= 0) best = 1;
        if (!best && row[0] === tok) best = 5;
        if (!best) return 0;
        total += best;
    }
    // shorter names are usually the plainer emoji: "heart" before "heart with arrow"
    return total * 100 - Math.min(entry.hay.length, 99);
}

// recents: array of characters, newest first. tone: 0 none, 1..5 light..dark.
function glyph(row, tone) {
    return row[3] && tone > 0 ? row[3][tone - 1] : row[0];
}

function search(query, recents, tone, limit) {
    build();
    limit = limit || 60;
    var q = String(query || "").trim().toLowerCase();
    var rank = {};
    (recents || []).forEach(function (c, n) { rank[c] = n + 1; });
    if (!q) {
        var out = [], seen = {};
        (recents || []).slice(0, limit).forEach(function (c) {
            for (var i = 0; i < rows.length; i++) {
                if (rows[i][0] === c || (rows[i][3] && rows[i][3].indexOf(c) >= 0)) {
                    if (!seen[i]) { seen[i] = 1; out.push({ ch: c, name: rows[i][1], group: rows[i][2] }); }
                    break;
                }
            }
        });
        for (var j = 0; j < rows.length && out.length < limit; j++)
            if (!seen[j] && rows[j][2] === "Smileys & Emotion") out.push({ ch: glyph(rows[j], tone), name: rows[j][1], group: rows[j][2] });
        return out;
    }
    var tokens = q.split(/\s+/).filter(Boolean);
    // hasOwnProperty: a query such as "constructor" must not find Object's own members.
    var aliasTokens = Object.prototype.hasOwnProperty.call(ALIASES, q) ? ALIASES[q].split(/\s+/) : null;
    var hits = [];
    for (var k = 0; k < index.length; k++) {
        var row = rows[index[k].i];
        var s = score(index[k], tokens, row);
        if (aliasTokens) {
            var a = score(index[k], aliasTokens, row);
            if (a) s = Math.max(s, a + 100000);   // an alias match leads, the plain matches follow
        }
        if (!s) continue;
        // A recent pick may be stored with a skin tone: look for every form of the row.
        var n = rank[row[0]] || 0;
        if (!n && row[3]) for (var f = 0; f < row[3].length && !n; f++) n = rank[row[3][f]] || 0;
        if (n) s += 5000 - n * 10;
        hits.push({ s: s, row: row });
    }
    hits.sort(function (a, b) { return b.s - a.s; });
    return hits.slice(0, limit).map(function (h) {
        return { ch: glyph(h.row, tone), name: h.row[1], group: h.row[2] };
    });
}
