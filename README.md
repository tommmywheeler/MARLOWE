# Marlowe's design studio

A pixel studio you can look round, with a small moving world for every game Marlowe is making. Pick one to read about it, then press Play to go to the game.

Site: https://tommmywheeler.github.io/MARLOWE/

| Game | Repo |
| --- | --- |
| Alien | [ALIEN](https://github.com/tommmywheeler/ALIEN) |
| Rocket Box | [LEGO](https://github.com/tommmywheeler/LEGO) |
| Mud and Glory | [FESTIVAL](https://github.com/tommmywheeler/FESTIVAL) |
| The Last Expedition | [Tests](https://github.com/tommmywheeler/Tests) |

## Add or change a game

Everything the site says about a game is in `js/games.js`. Copy a block, change the words and set `play` to the game's address. The room makes space for it by itself. Until a new game has its own little world it gets a mystery box.

- `js/worlds.js`: the 3D world and neon sign for each game
- `js/pics.js`: the moving pixel pictures
- `js/studio.js`: the room, the camera and the pixel look
- `js/marlowe.js`: the character
- `js/app.js`, `style.css`: the bar, the overview panel and the text

## Run it on your computer

```
python3 -m http.server
```

Then open http://localhost:8000. There is no build step, and the fonts and 3D library are in the repo.
