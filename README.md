# Marlowe's design studio

Marlowe's games, in one full-screen pixel studio. Click a game, the camera flies to it, and the big Play button goes straight to the game.

Site: https://tommmywheeler.github.io/MARLOWE/

| Game | Repo |
| --- | --- |
| Paper Pilot | [PAPER](https://github.com/tommmywheeler/PAPER) |
| Sunken Sands | [PIRATE](https://github.com/tommmywheeler/PIRATE) |
| Mud and Glory | [FESTIVAL](https://github.com/tommmywheeler/FESTIVAL) |

## Add or change a game

Everything the site says about a game is in `js/games.js`. Copy a block, change the words and set `play` to the game's address. Until a new game has its own little world and picture it gets a mystery box.

If a game's GitHub Pages site is not switched on, its button says "Coming soon" until it is.

`pirate/` is a copy of the PIRATE repo, so Sunken Sands can be played before that repo has GitHub Pages switched on. Once it does, the Play button uses that instead and this folder can go.

- `js/worlds.js`: the 3D world and neon sign for each game
- `js/scenes.js`: the big moving pixel pictures
- `thumbs/`: real pictures from the games, for the bar along the bottom
- `js/pics.js`: shares the pictures out to the screens, the bar and the cards
- `js/studio.js`: the room, the camera and the pixel look
- `js/marlowe.js`: the character
- `js/app.js`, `style.css`: the bar of games, the card and the Play button

Run `python3 stamp.py` before each push. It gives the files a new version so nobody's browser mixes old and new ones.

## Run it on your computer

```
python3 -m http.server
```

Then open http://localhost:8000. There is no build step, and the fonts and 3D library are in the repo.
