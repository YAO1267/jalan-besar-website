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
const sessions = [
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
const samples = [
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
const season = {
  id: "01",
  title: "A Journey Through Time",
  period: "Jan – Mar 2027",
  city: "Jalan Besar, Singapore",
  dates: [
    "2027-01-01",
    "2027-02-01",
    "2027-02-21",
    "2027-03-01",
    "2027-03-26",
    "2027-03-31",
    "2027-04-01",
  ],
  sites: [
    [1.31159, 103.860366],
    [1.310808, 103.85917],
    [1.31169, 103.859602],
    [1.308011, 103.858066],
    [1.311722, 103.85919],
  ],
};
const storageKey = "besar:season:" + season.id;
