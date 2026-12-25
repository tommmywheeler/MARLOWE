// Every game on the site. To add one, copy a block, change the words and point `play` at the live game.
// `id` picks the little world, the pixel picture and the neon sign. A new id gets a mystery box until it has its own.
// `updates` are the newest changes first: [date, what changed].
export const GAMES = [
  {
    id: 'alien', name: 'Alien',
    tag: 'Crash-land on a dune planet. Fix the ship. Get home.',
    idea: 'You hand out the snacks on a giant starship, and the crew have left without you. Your shuttle is smashed, the desert is full of hungry animals, and a dead city called Meridian has the parts you need. Somebody else wants them too.',
    how: ['Cut up the wreck for scrap and get the old buggy going', 'Build a base wherever you like, grow food and keep pets', 'Drive out to the ruins and the city for ship parts', 'Beat the giant sandworm, then ride it'],
    controls: 'Keyboard and mouse, or an Xbox controller',
    play: 'https://tommmywheeler.github.io/ALIEN/', repo: 'https://github.com/tommmywheeler/ALIEN',
    updates: [
      ['2026-12-25', 'Hoppers, Flyers and Sand Swimmers are back all over the open desert'],
      ['2026-12-25', 'A lab in the sky, and the Maker who lives there'],
      ['2026-12-25', 'The giant sandworm: fight it, feed it bombs, tame it, ride it'],
      ['2026-12-25', 'Pets with jobs, and animals you can ride'],
    ],
  },
  {
    id: 'rocket', name: 'Rocket Box',
    tag: 'Build a brick rocket. See how high it goes.',
    idea: 'A workshop bench, a box of bricks and a very big sky. Click a rocket together, carry it outside and light it. Every height you pass opens new parts, from 100 metres all the way to space and the moon.',
    how: ['Pick a nose, a body, an engine and some wings', 'Watch the bars to see if it will fly straight', 'Launch it, steer it and drop the empty stages', 'Pass a height mark to open better parts'],
    controls: 'Keyboard and mouse. Best on a computer',
    play: 'https://tommmywheeler.github.io/LEGO/', repo: 'https://github.com/tommmywheeler/LEGO',
    updates: [
      ['2026-12-25', 'New builder screen, with a picture for every part'],
      ['2026-12-25', 'Boosters no longer tip the rocket over'],
      ['2026-12-25', 'Height marks to beat, and a new workshop'],
    ],
  },
  {
    id: 'festival', name: 'Mud and Glory',
    tag: 'Run the biggest festival in the land.',
    idea: 'It starts as one empty field. Build the stages, book the bands, keep the loos working and open the gates. You only get one festival a year, so spend carefully and hope it does not rain.',
    how: ['Lay paths, then build stages, food stalls and campsites', 'Book made-up bands like The Damp Cagoules', 'Set the ticket price and the rules', 'Open the gates and fix whatever goes wrong'],
    controls: 'Mouse or touch',
    play: 'https://tommmywheeler.github.io/FESTIVAL/', repo: 'https://github.com/tommmywheeler/FESTIVAL',
    updates: [
      ['2026-12-25', 'Drag to lay paths and hedges in a straight line'],
      ['2026-12-25', 'A clear tool, with undo'],
      ['2026-12-25', 'Bigger stages have room for more bands'],
    ],
  },
  {
    id: 'expedition', name: 'The Last Expedition',
    tag: 'Survive in a huge wild country.',
    idea: 'A whole wild land to walk across, with snowy mountains in the north and rainforest in the south. Track animals, make camp, stay warm and help the people you meet along the way.',
    how: ['Follow tracks and hunt for food', 'Light a fire before the cold gets you', 'Help the people of Hollowmere and follow the story', 'Climb to the lookout at the top of the Three Fingers'],
    controls: 'Keyboard and mouse, or touch. Has multiplayer',
    play: 'https://tommmywheeler.github.io/Tests/', repo: 'https://github.com/tommmywheeler/Tests',
    updates: [
      ['2026-12-19', 'A brand new map, 30 kilometres across'],
      ['2026-12-19', 'A snowy forest with reindeer, wolves and wolverines'],
      ['2026-12-19', 'The Three Fingers are now three sheer spires'],
    ],
  },
];
