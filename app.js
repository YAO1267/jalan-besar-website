const keys = ["Explore", "Workshops", "Passport", "Showdown", "My journey"];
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
  },
  tab = 0,
  phase = 0;
try {
  const current = localStorage.getItem(storageKey);
  const legacy =
    season.id === "01" && !current ? localStorage.getItem("besar1") : null;
  Object.assign(state, JSON.parse(current ?? legacy));
  if (legacy) localStorage.setItem(storageKey, legacy);
} catch {}
state.votes = state.votes
  .filter((i) => Number.isInteger(i) && entries()[i])
  .slice(-1);
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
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
  dlg.setAttribute(
    "aria-label",
    dlg.querySelector("h2")?.textContent || "Street photographs",
  );
  dlg.scrollTop = 0;
}
function stampAction(i, label = "Stamp challenge") {
  return state.stamps.includes(i) || !ongoing
    ? btn(state.stamps.includes(i) ? "✓ In passport" : "View passport", "go(2)")
    : btn(label, "challenge(" + i + ")");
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
      art(i, "seal") +
      "<p>At the shop? Add this stop to your passport.</p>" +
      btn("Add stamp to passport", "collect(" + i + ")"),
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
    " of 5 collected</h2><small>Season " +
    season.id +
    " · " +
    season.title +
    '</small></div><div class="progress"><div style="width:' +
    20 * n +
    '%"></div></div><div class="stamps">' +
    shops
      .map((a, i) =>
        btn(
          art(i, "seal") + a[7] + (state.stamps.includes(i) ? " ✓" : ""),
          "detail(" + i + ")",
          "stamp " + (state.stamps.includes(i) ? "earned" : ""),
        ),
      )
      .join("") +
    '</div><div class="row"><span>' +
    (!ongoing
      ? participationNote
      : n < 3
        ? 3 - n + " more to unlock your sticker pack"
        : state.used
          ? "Sticker pack redeemed"
          : "Sticker pack unlocked!") +
    "</span>" +
    (!ongoing
      ? btn("Seasons", "archive()")
      : n < 3
        ? btn("Find a stop", "resetTour();filter=2;route=[];go(0)")
        : state.used
          ? ""
          : btn("Redeem", "redeem()")) +
    "</div></div>" +
    (!ongoing
      ? ""
      : "<p>Visit any three stops by " +
        season.end +
        ". No purchase needed. You can also collect stamps on a paper card.</p>")
  );
}
function redeem() {
  modal(
    "<h2>Heritage sticker pack</h2><p>Mark your sticker pack as collected in this passport.</p>" +
      btn("Confirm collection", "state.used=true;save();go(2)"),
  );
}
function workshops() {
  return (
    "<h1>Workshops</h1><p>" +
    (!ongoing
      ? participationNote + " Browse the workshop programme below."
      : "Join a local maker for a hands-on session. Take your piece home or enter it in Heritage Showdown for a chance to exhibit it in the shop.") +
    '</p><div class="workBrief"><div><strong>' +
    season.title +
    "</strong><br>" +
    brief +
    "</div>" +
    btn("How Showdown works", "show(0)", "pill") +
    '</div><div class="grid">' +
    sessions
      .map(
        ([i, name, desc, min], j) =>
          '<article class="card">' +
          craft(j) +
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
            !ongoing
              ? "Workshop details"
              : state.books[j]
                ? "View session"
                : "See sessions",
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
  if (!ongoing)
    return modal(
      craft(j) +
        `<h2>${name}</h2><small>${shops[i][0]} · ${min} min</small><p>${desc}</p><p>${participationNote}</p>` +
        btn("Explore the theme", "show(0)"),
    );
  modal(
    craft(j) +
      "<h2>" +
      name +
      "</h2><small>" +
      shops[i][0] +
      " · " +
      min +
      " min</small><p>" +
      desc +
      "</p>" +
      "<p>Want to exhibit your piece? Photograph it and enter Heritage Showdown by 20 " +
      season.second +
      ".</p>" +
      (state.books[j]
        ? "<h3>Session saved to My journey</h3><p>" +
          esc(state.books[j]) +
          "</p>" +
          btn("Enter Showdown", "show(1)") +
          " " +
          btn(
            "Remove session",
            "state.books[" + j + "]=null;save();go(tab)",
            "quiet",
          )
        : '<label>Available sessions · Singapore time<select id="slot"><option>6 ' +
          season.second +
          " " +
          season.year +
          " · 10 am</option><option>13 " +
          season.second +
          " " +
          season.year +
          " · 2 pm</option></select></label>" +
          btn("Save session", "reserve(" + j + ")")),
  );
}
function reserve(j) {
  state.books[j] = $("#slot").value;
  save();
  go(tab);
  book(j);
}
function resetDemo() {
  if (
    confirm(
      "Clear this season’s progress in this browser? This won’t affect Google Forms submissions.",
    )
  ) {
    localStorage.removeItem(storageKey);
    if (season.id === "01") localStorage.removeItem("besar1");
    location.reload();
  }
}
