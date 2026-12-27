# Slay Bells: the Wi-Fi party, and the source

This folder is the whole game with its source. To start the party, run `node party/server.mjs` here. The
[main page](../README.md#the-wi-fi-party) has the full instructions.

For all four games without phones or a server, open `index.html` in a browser. No internet needed.

## What is where

| | |
|---|---|
| `js/heist.js` | the cartoon Cheese Heist |
| `js/cast.js`, `js/core.js`, `js/menu.js` | its animals and weapons; keys, sound, music and blood; the menu |
| `js/night.js`, `js/maims.js` | Violent Night and Twelve Maims |
| `heist/src/` | the 3D Cheese Heist: `rules.js` who dies and how, `creature.js` the animals, `house.js` the set, `view.js` poses and camera |
| `party/src/server.mjs` | the party server |
| `party/pad.html` | the page on the phones |
| `party/src/flat.js`, `heist/src/party.js` | the lobby |
| `tools/` | tests, computer players, and the scripts that build the website |

These files are built, so change their sources instead: `heist/game.js`, `heist/assets.js`, `party/server.mjs`, `js/party.js`.

## Changing something

The cartoon games need no build: edit a file and reload. For the rest, run `pnpm install` once, then

- `node heist/build.mjs` after a change in `heist/src` (add `--assets` if a model or texture changed)
- `node party/build.mjs` after a change in `party/src` or `heist/src/party.js`
- `node tools/party-test.mjs flat` to test the party with simulated phones. Without `flat` it runs every scenario.
- `node tools/sim.mjs` to let computer players play whole rounds of the 3D game

The tools were written for a Mac and expect Google Chrome in the Applications folder.
