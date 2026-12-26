// Every game in the studio, in order. To add one, copy a block, change the words and point `play` at the live game.
// `id` picks its little world (worlds.js) and its picture (pics.js). A new id gets a mystery box until it has its own.
export const GAMES = [
  {
    id: 'paper', name: 'Paper Pilot', kind: 'Racing',
    tag: 'Race a paper plane through a giant mansion.',
    idea: 'Fly through the rings from room to room against nine rivals. Hit something hard and you turn into a paper ball.',
    controls: 'Keyboard, touch or Xbox controller',
    play: 'https://tommmywheeler.github.io/PAPER/',
  },
  {
    id: 'pirate', name: 'Sunken Sands', kind: 'Adventure',
    tag: 'Be a pirate captain. Keep your crew fed, or walk the plank.',
    idea: 'Fight with cannons, dig up treasure and grow a fleet. Something enormous is waiting at the edge of the world.',
    controls: 'Keyboard and mouse, touch or Xbox controller',
    play: 'https://tommmywheeler.github.io/PIRATE/',
  },
  {
    id: 'deserted', name: 'Deserted', kind: 'Survival',
    tag: 'Crash-land on a dune planet. Fix the ship. Get home.',
    idea: 'Fix the buggy, build a base and tame the animals. A dead city has the parts you need, and somebody else wants them too.',
    controls: 'Keyboard and mouse, or Xbox controller',
    play: 'https://tommmywheeler.github.io/ALIEN/',
  },
  {
    id: 'festival', name: 'Mud and Glory', kind: 'Tycoon',
    tag: 'Build and run the biggest festival in the land.',
    idea: 'Start with one empty field. Build the stages, book the bands and keep the loos working.',
    controls: 'Mouse or touch',
    play: 'https://tommmywheeler.github.io/FESTIVAL/',
  },
];
