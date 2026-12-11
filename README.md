# dms-emoji

Emoji, accented letters and symbols in the [DankMaterialShell](https://github.com/AvengeMedia/DankMaterialShell) launcher. Type `:e` and a word; Enter copies the character.

<p align="center"><img src="docs/launcher.png" width="560" alt="Launcher listing hearts"></p>

## Features

- **Unicode 18 emoji data**, about 1 900 emoji, plus around 1 000 other characters: accented Latin letters, arrows, maths, currency, Greek, punctuation, shapes and box drawing.
- **Search by words.** `thumbs up`, `latin small letter e acute`, `rightwards arrow`. Every word must match the start of a word in the name; the plainest name ranks first.
- **Short aliases** such as `lol`, `ok`, `ship`, `tada` and `shrug`.
- **Recents.** What you copy last comes first, and an empty query shows your recents.
- **Skin tone.** Pick a tone once; people and hand emoji appear in it.
- **No processes while typing.** Search runs in JavaScript over a 150 KB table.

Not included: Nerd Font glyphs.

## Install

```sh
git clone https://github.com/Matnazar-Matnazarov/dms-emoji ~/.config/dms/plugins/dmsEmoji
dms ipc call plugin-scan scan && dms ipc call plugins enable dmsEmoji
```

Trigger, skin tone and recents size are in **Settings → Plugins → Emoji**.

## Data

`data.js` is generated from Unicode's `emoji-test.txt` and Python's `unicodedata`:

```sh
curl -fsSLO https://unicode.org/Public/emoji/latest/emoji-test.txt
python3 -I tools/gen_data.py emoji-test.txt > data.js
node tests/finder.test.js
```

Emoji data © Unicode, Inc., under the [Unicode terms of use](https://www.unicode.org/terms_of_use.html).

MIT © Matnazar Matnazarov
