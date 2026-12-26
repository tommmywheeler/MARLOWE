// Every game on the site, in the order they are shown. The first one is the big one on the front page.
// To add a game, copy a block, change the words and point `play` at the live game.
// `id` picks its little world (worlds.js) and its picture (pics.js). A new id gets a mystery box until it has its own.
// `updates` are the newest changes first: [date, what changed].
export const GAMES = [
  {
    id: 'paper', name: 'Paper Pilot', kind: 'Racing',
    tag: 'Race a paper plane through a giant mansion.',
    idea: 'Fold a plane, throw it off the line and race nine rivals from room to room, through the great hall, the kitchen, the library and out past the glasshouse. Every ring gives you a choice of high or low. Hit something hard and you turn into a paper ball.',
    how: ['Follow the rings, and pick the high one or the low one', 'Fly close to things without touching them to go faster', 'Fire missiles at whoever is in front, or turn missiles off', 'Win levels and coins to open new planes and skins', 'Paint your own plane any way you like'],
    facts: [['Ways to play', 'Race, Timed or Just fly around'], ['Controls', 'Keyboard or Xbox controller, with buttons on screen for touch'], ['Watch out for', 'Snips, who cuts every corner']],
    play: 'https://tommmywheeler.github.io/PAPER/',
    updates: [['2026-12-26', 'First version: the mansion race']],
  },
  {
    id: 'pirate', name: 'Sunken Sands', kind: 'Adventure',
    tag: 'Be a pirate captain. Keep your crew fed, or walk the plank.',
    idea: 'You start with one ship and a big empty map. Fight with cannons, climb aboard other ships, dig up treasure and trade in the ports. Feed your crew and keep the grog flowing, or they will throw you off your own ship. Something enormous is waiting at the edge of the world.',
    how: ['Sail out and fill in your sea chart', 'Line up your cannons, then board the enemy ship', 'Find the pieces of the legendary treasure map', 'Hire a crew, give them jobs and grow a fleet', 'Take on the Kraken, and then Cthulhu'],
    facts: [['Controls', 'Keyboard and mouse, touch or Xbox controller'], ['Watch out for', 'Sirens, tsunamis and a very angry whale'], ['Top tip', 'Climb a lighthouse to see more of the map']],
    play: 'https://tommmywheeler.github.io/PIRATE/',
    updates: [['2026-12-26', 'First version: set sail']],
  },
  {
    id: 'deserted', name: 'Deserted', kind: 'Survival',
    tag: 'Crash-land on a dune planet. Fix the ship. Get home.',
    idea: 'You hand out the snacks on a giant starship, and the crew have left without you. Your shuttle is smashed, the desert is full of hungry animals, and a dead city called Meridian has the parts you need. Somebody else wants them too.',
    how: ['Cut up the wreck for scrap and get the old buggy going', 'Build a base wherever you like and grow food', 'Tame animals with snacks, then ride them', 'Drive out to the ruins and the city for ship parts', 'Beat the giant sandworm, then ride that too'],
    facts: [['Ways to play', 'Survival, Freedom or Creative'], ['Controls', 'Keyboard and mouse, or Xbox controller'], ['Used to be called', 'Alien']],
    play: 'https://tommmywheeler.github.io/ALIEN/',
    updates: [
      ['2026-12-26', 'Ten kinds of desert animal, and you can tame them'],
      ['2026-12-26', 'Three ways to play: Survival, Freedom and Creative'],
      ['2026-12-26', 'Escape pods to find, with crew logs inside'],
      ['2026-12-25', 'The giant sandworm: fight it, feed it bombs, tame it, ride it'],
    ],
  },
  {
    id: 'festival', name: 'Mud and Glory', kind: 'Tycoon',
    tag: 'Build and run the biggest festival in the land.',
    idea: 'It starts as one empty field. Build the stages, book the bands, keep the loos working and open the gates. You only get one festival a year, so spend carefully and hope it does not rain.',
    how: ['Lay paths, then build stages, food stalls and campsites', 'Book made-up bands like The Damp Cagoules', 'Set the ticket price and the rules', 'Open the gates and fix whatever goes wrong'],
    facts: [['Controls', 'Mouse or touch'], ['Who turns up', 'Indie kids, ravers, rockers, folkies, families and glampers'], ['Top tip', 'Families remember every bad toilet']],
    play: 'https://tommmywheeler.github.io/FESTIVAL/',
    updates: [
      ['2026-12-25', 'Drag to lay paths and hedges in a straight line'],
      ['2026-12-25', 'A clear tool, with undo'],
      ['2026-12-25', 'Bigger stages have room for more bands'],
    ],
  },
];
