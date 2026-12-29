const shops = [
  [
    "Chye Seng Huat Hardware",
    "150 Tyrwhitt Road",
    "Coffee",
    "Look past the coffee counter. The hardware name carries a trace of the building’s industrial past into its life as a roastery.",
    "Which trade does the name recall?",
    "Hardware",
    "Tailoring",
    "CSHH",
  ],
  [
    "The Fashion Pulpit",
    "298 Jalan Besar",
    "Fashion",
    "Clothing swaps give older garments a second life. Look for a seam or pocket that could become the starting point for a new design.",
    "Which choice keeps fabric in use?",
    "Restyling a shirt",
    "Discarding a shirt",
    "PULPIT",
  ],
  [
    "The Cassette Club",
    "320 Jalan Besar",
    "Music",
    "Before streaming, a mixtape meant choosing a sequence of songs to fit on two sides of a cassette. Here, that ritual becomes a personalised gift.",
    "What gave a mixtape its two sides?",
    "A cassette",
    "A playlist",
    "CASSETTE",
  ],
  [
    "Ming Chung Restaurant",
    "67 Maude Road",
    "Food",
    "Founded in 1933, this restaurant connects the neighbourhood to Henghua migration through food and family recipes.",
    "Which food tradition is celebrated here?",
    "Henghua",
    "Peranakan",
    "MING CHUNG",
  ],
  [
    "Sing Huat Hardware & Machinery",
    "327 Jalan Besar",
    "Tools",
    "Hardware suppliers helped keep workshops running. Look at the shapes of hand tools and imagine turning their outlines into a wearable pattern.",
    "Which tool tightens a nut?",
    "A spanner",
    "A paintbrush",
    "SING HUAT",
  ],
];
let sessions = [
  [
    1,
    "Second-life stitching",
    "Turn a denim offcut into a pocket inspired by the shutters of Jalan Besar.",
    60,
  ],
  [
    2,
    "Make a mixtape",
    "Record a neighbourhood sound story and illustrate a cassette sleeve.",
    45,
  ],
  [
    4,
    "Tools in print",
    "Use silhouettes of workshop tools to print your own tote bag.",
    45,
  ],
];
const originalEntries = [
  {
    title: "Five-foot way",
    id: 1,
    story: "A salvaged denim pocket folds out like a shophouse awning.",
    name: "Mei",
  },
  {
    title: "Side A, Jalan Besar",
    id: 2,
    story:
      "A cassette sleeve turns the rhythm of workshop shutters into a sound wave.",
    name: "Kai",
  },
  {
    title: "Open end",
    id: 4,
    story: "Repeating spanner outlines form a floral print on a reusable tote.",
    name: "Ari",
  },
];
const editions = [
  [
    "A Journey|Through|Time",
    "Give an old trade a new use. Start with a detail that has survived a change of hands.",
    "edition",
    "#a7352b",
  ],
  [
    "Sounds|of the|Street",
    "Listen for a shutter rattling or a tool striking metal. Turn that rhythm into a design.",
    "cover-sounds",
    "#27695e",
    [
      [
        "A seam in time",
        "Stitch the rhythm of a sewing machine across a denim pocket.",
        "Backbeat",
        "Short and long stitches echo the treadle of a sewing machine.",
      ],
      [
        "Street recordings",
        "Layer street sounds on a cassette and draw the loudest moment on its sleeve.",
        "Morning shift",
        "A rolling shutter opens the track. The coffee grinder answers.",
      ],
      [
        "Print a rhythm",
        "Repeat a spanner print in time with a hammer on the workbench.",
        "Four beats",
        "Each cluster of tools on the tote marks four beats of a hammer.",
      ],
    ],
  ],
  [
    "Patterns|of the|Block",
    "Look up at the shutters and down at the tiles. Find a repeating shape and make it your own.",
    "cover-patterns",
    "#87384d",
    [
      [
        "Shutter stitches",
        "Piece together denim strips in the pattern of louvred windows.",
        "Slats",
        "Overlapping folds let a glimpse of the lining through, like light through shutters.",
      ],
      [
        "Loops on tape",
        "Record a loop and draw its repeats as a row of arches on a cassette sleeve.",
        "Under the arcade",
        "Footsteps repeat at each pillar, one loop per arch.",
      ],
      [
        "Tool mosaics",
        "Rotate a spanner shape to print a tile pattern on cotton.",
        "Corner tile",
        "Four spanner heads meet like the corners of a floor tile.",
      ],
    ],
  ],
  [
    "Gifts|from the|Street",
    "Make a gift for someone who keeps Jalan Besar running. Tell their story through one everyday object.",
    "cover-gifts",
    "#754026",
    [
      [
        "A pocket for a friend",
        "Sew a pocket from a worn pair of jeans to hold a favourite tool.",
        "Close at hand",
        "A pocket for the tailor who always lends me her chalk.",
      ],
      [
        "A dedication on tape",
        "Make a mixtape for a shopkeeper and illustrate a dedication on its cover.",
        "Last song",
        "A tape for the uncle who stays until the last shutter comes down.",
      ],
      [
        "A carryall for tools",
        "Print a cotton bag with the tools of someone you admire.",
        "For Dad",
        "A tote covered in the spanners my father taught me to use.",
      ],
    ],
  ],
];
const currentEdition = 2;
const themes = [
  [
    "What can an old shop teach a new maker?",
    "At Chye Seng Huat Hardware, the sign still tells you about tools even as the smell of coffee fills the room. This season explored how a place can change its purpose and still carry a memory of its past.",
    "A maker could borrow the folding motion of a shop awning and turn it into a pocket that opens out. The connection is in how it works.",
  ],
  [
    "What does Jalan Besar sound like?",
    "Before you see a shop open, you might hear the metal shutter lift. A sewing machine starts, pauses and starts again. This season asked makers to capture a moment like that in something you could hold.",
    "Imagine stitching a quick run of short stitches, leaving a gap, then starting again. Run a finger along the seam and you can feel the rhythm of the machine.",
  ],
  [
    "Which pattern would you take home?",
    "Walk a five-foot way and watch the shadows between the pillars. Each arch repeats, but a doorway or a stall breaks the rhythm. This season, find a pattern that tells someone where you were in Jalan Besar.",
    "Try turning the slats of a shutter into overlapping strips of denim. Leave a flash of colour between two folds, like light through a window. In your entry, tell us where you saw the pattern and what you changed.",
  ],
  [
    "Who would you make something for?",
    "Think of the person who opens up before breakfast, sharpens tools or mends a torn sleeve. Next season, makers will design a gift around one small thing a neighbour does every day.",
    "Picture a tailor who is always searching for chalk. A pocket sewn from leftover denim could keep it close at hand. What would you add that only this person would recognise?",
  ],
];
const chosen = Number(new URLSearchParams(location.search).get("season"));
const quarter =
  Number.isInteger(chosen) && chosen >= 1 && chosen <= editions.length
    ? chosen - 1
    : currentEdition;
const [heading, brief, coverImage, accent, projects] = editions[quarter];
const [themeQuestion, themeStory, themeExample] = themes[quarter];
function calendar(q) {
  const [first, second, last, firstYear, year, day] = [
    ["June", "July", "August", 2026, 2026, 31],
    ["September", "October", "November", 2026, 2026, 30],
    ["December", "January", "February", 2026, 2027, 28],
    ["March", "April", "May", 2027, 2027, 31],
  ][q];
  const status =
    q < currentEdition ? "Past" : q === currentEdition ? "Ongoing" : "Upcoming";
  return {
    first,
    second,
    last,
    firstYear,
    year,
    status,
    period:
      first.slice(0, 3) +
      (firstYear === year ? "" : " " + firstYear) +
      " – " +
      last.slice(0, 3) +
      " " +
      year,
    end: day + " " + last,
  };
}
const ongoing = quarter === currentEdition,
  past = quarter < currentEdition;
const participationNote = past
  ? "This season has ended."
  : "This season opens on 1 March 2027.";
const season = {
  id: String(quarter + 1).padStart(2, "0"),
  title: heading.replaceAll("|", " "),
  ...calendar(quarter),
  city: "Jalan Besar, Singapore",
  sites: [
    [1.31159, 103.860366],
    [1.310808, 103.85917],
    [1.31169, 103.859602],
    [1.308011, 103.858066],
    [1.311722, 103.85919],
  ],
};
const storageKey = "besar:season:" + season.id;

document.documentElement.style.setProperty("--red", accent);
if (projects) {
  sessions = projects.map(([name, desc], j) => [
    sessions[j][0],
    name,
    desc,
    sessions[j][3],
  ]);
}
// Prototype selections by shop ID. Leave unpublished results empty.
const winningShops = [1, 2, null, null];
function entriesFor(q) {
  const work = editions[q][4];
  return work
    ? work.map(([, , title, story], j) => ({
        ...originalEntries[j],
        title,
        story,
      }))
    : originalEntries;
}
const seasonEntries = editions.map((_, q) => entriesFor(q));
const samples = seasonEntries[quarter];
const winners = editions.map((_, q) =>
  q < currentEdition
    ? seasonEntries[q].find((e) => e.id === winningShops[q])
    : undefined,
);
const winner = winners[quarter];
