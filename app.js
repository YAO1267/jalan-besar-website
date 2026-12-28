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
const keys = ["Map", "Workshops", "Passport", "Showdown", "My journey"];
const paths = [
  "M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17",
  "M4 20l5-1L21 7l-4-4L5 15z M14 6l4 4M4 4l5 5M15 15l5 5",
  "M5 3h14v18H5z M9 17h6 M16 10a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  "M6 3h12v5a6 6 0 1 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 14v6M7 21h10",
  "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  "M9 6l6 6-6 6",
  "M5 12h14M12 5v14",
  "M5 12h14",
  "M5 5l14 14M19 5L5 19",
  "M4 11a8 8 0 1 1 2 7M4 4v7h7",
  "M3 8l9-5 9 5-9 5zM3 13l9 5 9-5M3 17l9 5 9-5",
  "M4 12l5 5L20 6",
];
const icon = (i) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
const $ = (s) => document.querySelector(s),
  dlg = $("dialog"),
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
let state = {
    stamps: [],
    books: [],
    votes: [],
    entry: null,
    used: false,
    joined: false,
  },
  tab = 0,
  phase = 0;
try {
  Object.assign(state, JSON.parse(localStorage.getItem("besar1")));
} catch {}
function save() {
  try {
    localStorage.setItem("besar1", JSON.stringify(state));
  } catch {
    alert(
      "Storage is full or unavailable. Changes will last only for this visit.",
    );
  }
}
const btn = (label, fn, cls = "primary", title = "") =>
  `<button type="button" class="${cls}" onclick="${fn}" ${title ? 'aria-label="' + title + '" title="' + title + '"' : ""}>${label}</button>`;
function modal(content) {
  dlg.innerHTML = btn(icon(8), "dlg.close()", "round", "Close") + content;
  if (!dlg.open) dlg.showModal();
  else dlg.querySelector("button").focus();
  dlg.scrollTop = 0;
}
function go(n = tab) {
  dlg.close();
  tab = n;
  $("header").innerHTML =
    btn(facade + "Besar Trails", "go(5)", "logo") +
    "<nav>" +
    keys
      .slice(0, 4)
      .map((k, i) => btn(icon(i) + k, "go(" + i + ")", i === n ? "active" : ""))
      .join("") +
    "</nav>" +
    btn(icon(4) + "My journey", "go(4)", "profile", "My journey");
  $("main").innerHTML =
    n === 5
      ? cover()
      : n === 0
        ? explore()
        : `<section class="page"><div class="eyebrow">Jalan Besar &nbsp; / &nbsp; Jan – Mar 2027</div>${[null, workshops, passport, showdown, journey][n]()}<footer>Student concept · Sample activities and rewards · Saved on this browser only</footer></section>`;
  document.body.dataset.page = n;
  if (n === 5) changeFrame(0);
  if (!n) mapEvents();
  $("main").tabIndex = -1;
  $("main").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function visible(i) {
  return (
    filter === 0 ||
    (filter === 1 && sessions.some((a) => a[0] === i)) ||
    (filter === 2 && !state.stamps.includes(i)) ||
    (filter === 3 && route.includes(i))
  );
}
function place(i) {
  let a = shops[i];
  return btn(
    "<b class=number>" +
      (filter === 3 ? route.indexOf(i) + 1 : i + 1) +
      "</b>" +
      art(i, "thumb") +
      "<span>" +
      a[0] +
      "<small>" +
      a[2] +
      " · " +
      a[1] +
      "</small></span>" +
      icon(state.stamps.includes(i) ? 11 : 5),
    "detail(" + i + ")",
    "place",
  );
}
function explore() {
  let ids = (filter === 3 ? route : [0, 1, 2, 3, 4]).filter(visible);
  return `<div class="explore"><aside><div class="eyebrow">Singapore &nbsp; / &nbsp; Heritage trail</div><h1>Jalan Besar<span style="color:var(--red)">.</span></h1><p>Five stops, five stories. Collect three stamps to unlock a neighbourhood reward.</p><div class="chips">${["All stops", "Workshops", "Unvisited"].map((a, i) => btn(a, "filter=" + i + ";route=[];go(0)", "chip " + (filter === i ? "chosen" : ""))).join("")}</div>${filter === 3 ? '<div class="row"><h3>Your trail</h3>' + btn("Clear", "route=[];filter=0;go(0)", "quiet") + "</div>" : ""}${ids.map(place).join("") || "<p>All five collected!</p>" + btn("View passport", "go(2)")}<footer>Student concept · Proposed stops · Jan – Mar 2027</footer></aside><section class="map" aria-label="Illustrated trail"><canvas class="scene"></canvas>${shops.map((a, i) => `<button class="pin" data-id="${i}" aria-label="${a[0]}" title="${a[0]}" onclick="detail(${i})"><svg width="43" height="52" viewBox="0 0 44 53"><path fill="${state.stamps.includes(i) ? "#164638" : "#ce4c25"}" stroke="#fffdf3" stroke-width="3" d="M22 51Q2 32 2 22a20 20 0 1 1 40 0Q42 32 22 51Z"/><text x="22" y="28" fill="white" font-size="19" text-anchor="middle" font-weight="bold">${state.stamps.includes(i) ? "✓" : filter === 3 ? route.indexOf(i) + 1 : i + 1}</text></svg></button>`).join("")}${btn(icon(0) + "Plan a trail", "plan()", "primary plan")}${btn(icon(9), "homeMap()", "square reset", "Reset view")}<div class="tools">${btn(icon(10), "angle+=Math.PI/4;draw()", "square", "Rotate map") + btn(icon(6), "scaleMap(1.2)", "square", "Zoom in") + btn(icon(7), "scaleMap(.83)", "square", "Zoom out")}</div><div class="legend">Illustrated map · Not to scale</div></section></div>`;
}
function plan() {
  modal(
    '<h2>Plan a trail</h2><label>Time available<select id="time"><option value="2">30 minutes</option><option value="3" selected>1 hour</option><option value="5">2 hours</option></select></label><label>Start with<select id="interest">' +
      shops
        .map((a, i) => '<option value="' + i + '">' + a[2] + "</option>")
        .join("") +
      "</select></label><p>Sample itinerary. Check walking times before you go.</p>" +
      btn("Show my trail", "makeTrail()"),
  );
}
function makeTrail() {
  let i = +$("#interest").value;
  route = [i];
  while (route.length < +$("#time").value) {
    let dist = (j) =>
      Math.hypot(sites[i][0] - sites[j][0], sites[i][1] - sites[j][1]);
    i = [0, 1, 2, 3, 4]
      .filter((j) => !route.includes(j))
      .sort((a, b) => dist(a) - dist(b))[0];
    route.push(i);
  }
  filter = 3;
  homeMap();
  go(0);
}
function detail(i) {
  let a = shops[i],
    j = sessions.findIndex((x) => x[0] === i);
  modal(
    streetNote(i) +
      '<div class="eyebrow">Stop 0' +
      (i + 1) +
      " · " +
      a[2] +
      "</div><h2>" +
      a[0] +
      '</h2><a style="color:inherit" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(a[1] + ", Singapore") +
      '">' +
      a[1] +
      " ↗</a><p>" +
      a[3] +
      '</p><div class="actions">' +
      (state.stamps.includes(i)
        ? btn("✓ In passport", "go(2)")
        : btn("Stamp challenge", "challenge(" + i + ")")) +
      (j >= 0 ? btn("View workshop", "book(" + j + ")", "pill") : "") +
      "</div>",
  );
}
function challenge(i) {
  let a = shops[i];
  modal(
    '<div class="eyebrow">Stamp challenge</div><h2>' +
      a[4] +
      "</h2>" +
      (i % 2 ? [6, 5] : [5, 6])
        .map((j) =>
          btn(
            a[j],
            j === 5
              ? "scan(" + i + ")"
              : "this.textContent='Try again';this.disabled=true",
            "pill answer",
          ),
        )
        .join(""),
  );
}
function scan(i) {
  modal(
    '<div class="eyebrow">Correct!</div><h2>Collect your stamp</h2>' +
      art(i) +
      "<p>At the shop, scan the merchant’s QR code.</p>" +
      btn("Simulate QR scan", "collect(" + i + ")"),
  );
}
function collect(i) {
  if (!state.stamps.includes(i)) state.stamps.push(i);
  save();
  go(2);
  document.querySelectorAll(".stamp")[i].classList.add("fresh");
}
function passport() {
  let n = state.stamps.length;
  return (
    '<h1>Heritage passport</h1><div class="book"><div class="row"><h2>' +
    n +
    ' of 5 collected</h2><small>JALAN BESAR &nbsp; 01 / 27</small></div><div class="progress"><div style="width:' +
    20 * n +
    '%"></div></div><div class="stamps">' +
    shops
      .map((a, i) =>
        btn(
          art(i, "seal") + a[7],
          "detail(" + i + ")",
          "stamp " + (state.stamps.includes(i) ? "earned" : ""),
        ),
      )
      .join("") +
    '</div><div class="row"><span>' +
    (n < 3
      ? 3 - n + " more to unlock your sticker pack"
      : state.used
        ? "Sticker pack redeemed"
        : "Sticker pack unlocked!") +
    "</span>" +
    (n < 3
      ? btn("Find a stop", "filter=2;go(0)")
      : state.used
        ? ""
        : btn("Redeem", "redeem()")) +
    "</div></div><p>Visit any three stops by 31 March. No purchase needed. You can also collect stamps on a paper card.</p>"
  );
}
function redeem() {
  modal(
    "<h2>Heritage sticker pack</h2><p>Show your passport at a participating stop. This is a sample reward.</p>" +
      btn("Confirm collection", "state.used=true;save();go(2)"),
  );
}
function workshops() {
  return (
    '<h1>Make it yours</h1><p>Small workshops hosted by neighbourhood makers.</p><div class="grid">' +
    sessions
      .map(
        ([i, name, desc, min], j) =>
          '<article class="card">' +
          art(i) +
          "<div><small>" +
          shops[i][0] +
          " · " +
          min +
          " min</small><h3>" +
          name +
          "</h3><p>" +
          desc +
          "</p>" +
          btn(
            state.books[j] ? "View booking" : "See sessions",
            "book(" + j + ")",
          ) +
          "</div></article>",
      )
      .join("") +
    "</div>"
  );
}
function book(j) {
  let [i, name, desc, min] = sessions[j];
  modal(
    art(i) +
      "<h2>" +
      name +
      "</h2><small>" +
      shops[i][0] +
      " · " +
      min +
      " min</small><p>" +
      desc +
      "</p>" +
      (state.books[j]
        ? "<h3>Demo booking confirmed</h3><p>" +
          state.books[j] +
          "</p>" +
          btn("Enter Showdown", "phase=0;go(3)") +
          " " +
          btn(
            "Cancel booking",
            "state.books[" + j + "]=null;save();go(tab)",
            "quiet",
          )
        : '<label>Sample sessions<select id="slot"><option>23 Jan 2027 · 10 am</option><option>13 Feb 2027 · 2 pm</option></select></label>' +
          btn("Book demo session", "reserve(" + j + ")")),
  );
}
function reserve(j) {
  state.books[j] = $("#slot").value;
  save();
  go(tab);
  book(j);
}
function journey() {
  return (
    "<h1>My journey</h1><p>" +
    (state.used
      ? "Sticker pack redeemed"
      : state.stamps.length >= 3
        ? "Sticker pack ready to collect"
        : 3 - state.stamps.length + " more stamps for a sticker pack") +
    '</p><div class="grid"><article><h3>Passport</h3><p>' +
    state.stamps.length +
    " stamps collected</p>" +
    btn("View passport", "go(2)") +
    "</article><article><h3>My workshops</h3><div>" +
    sessions
      .map((a, j) =>
        state.books[j]
          ? "<p>" +
            btn(a[1], "book(" + j + ")", "quiet") +
            "<br>" +
            state.books[j] +
            "</p>"
          : "",
      )
      .join("") +
    "</div><p>" +
    btn("Browse workshops", "go(1)", "pill") +
    "</p></article><article><h3>Heritage Showdown</h3><p>" +
    (state.entry
      ? esc(state.entry.title)
      : state.joined
        ? "Registered"
        : "Open to all") +
    " · " +
    state.votes.length +
    " votes cast</p>" +
    btn("View Showdown", "phase=0;go(3)") +
    "</article></div>" +
    btn("Reset demo", "resetDemo()", "quiet")
  );
}
function resetDemo() {
  if (confirm("Clear this browser’s stamps, bookings, submission and votes?")) {
    localStorage.removeItem("besar1");
    location.reload();
  }
}
