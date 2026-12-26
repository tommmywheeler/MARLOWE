# Marlowe's design studio

The website for Marlowe's games. The front page has every game, each game has its own page, and Play goes straight to the game. The banner is a small 3D pixel studio that moves to whichever game you are looking at.

Site: https://tommmywheeler.github.io/MARLOWE/

| Game | Repo |
| --- | --- |
| Paper Pilot | [PAPER](https://github.com/tommmywheeler/PAPER) |
| Sunken Sands | [PIRATE](https://github.com/tommmywheeler/PIRATE) |
| Deserted | [ALIEN](https://github.com/tommmywheeler/ALIEN) |
| Mud and Glory | [FESTIVAL](https://github.com/tommmywheeler/FESTIVAL) |

## Add or change a game

Everything the site says about a game is in `js/games.js`. Copy a block, change the words and set `play` to the game's address. The first game in the list gets the big button on the front page. Until a new game has its own little world and picture it gets a mystery box.

If a game's GitHub Pages site is not switched on, its button says "Coming soon" until it is.

- `js/worlds.js`: the 3D world and neon sign for each game
- `js/pics.js`: the moving pixel covers
- `js/studio.js`: the room, the camera and the pixel look
- `js/marlowe.js`: the character
- `js/app.js`, `style.css`: the pages

## Run it on your computer

```
python3 -m http.server
```

Then open http://localhost:8000. There is no build step, and the fonts and 3D library are in the repo.
