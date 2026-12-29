function entries() {
  return state.entry ? [...samples, state.entry] : samples;
}
function photo(e) {
  return e.img
    ? '<img class="art" alt="Submitted creation" src="' + esc(e.img) + '">'
    : craft(
        sessions.findIndex((a) => a[0] === e.id),
        true,
      );
}
function vote(i) {
  const old = state.votes[0],
    remove = old === i;
  const action = remove
    ? "Withdraw vote"
    : old === undefined
      ? "Confirm vote"
      : "Change vote";
  modal(`<small>People’s choice · Season ${season.id}</small><h2>${esc(entries()[i].title)}</h2>
  <p>${remove ? "Withdraw your vote for this creation?" : old === undefined ? "Choose this creation for People’s choice?" : "This will replace your vote for “" + esc(entries()[old].title) + "”."}</p>
  <p>One vote per season, saved in this browser.</p><div class="actions">${btn(action, "recordVote(" + (remove ? -1 : i) + ")") + btn("Cancel", "dlg.close()", "pill")}</div>`);
}
function recordVote(i) {
  state.votes = i < 0 ? [] : [i];
  save();
  const y = scrollY;
  show(2);
  scrollTo(0, y);
  document
    .querySelectorAll(".gallery .actions button:first-child")
    [Math.max(0, i)]?.focus({ preventScroll: true });
}
function awardMark() {
  return `<span class="awardMark">${icon(3)} People’s Choice winner</span>`;
}
function results() {
  const order = [
    quarter,
    ...editions.map((_, q) => q).filter((q) => q !== quarter),
  ];
  return `<section class="awards"><h2>People’s Choice</h2>
 ${winner ? "" : `<p>Season ${season.id} results will be announced on ${season.end} ${season.year}.</p><h3>Past winners</h3>`}
 ${order
   .map((q) => {
     const e = winners[q];
     if (!e) return "";
     const j = sessions.findIndex((s) => s[0] === e.id);
     const action =
       q === quarter
         ? btn(
             "View creation",
             "entryDetail(" + samples.indexOf(e) + ")",
             "pill",
           )
         : `<a class="quiet" href="?season=0${q + 1}#exhibition">Visit Season 0${q + 1} archive</a>`;
     return `<article class="awardFeature"><div class="craft" role="img" aria-label="${esc(e.title)}" style="background-position:${j * 50}% 100%"></div><div><small>Season 0${q + 1} · ${editions[q][0].replaceAll("|", " ")}</small><h2>${esc(e.title)}</h2><strong>${esc(e.name)} × ${shops[e.id][0]}</strong><p>${esc(e.story)}</p>${action}</div></article>`;
   })
   .join("")}</section>`;
}
function entryDetail(i) {
  let e = entries()[i];
  modal(
    photo(e) +
      (e === winner ? awardMark() : "") +
      '<div class="eyebrow">Heritage Showdown · ' +
      (e.img ? "Your submission" : "Season " + season.id + " creation") +
      "</div><h2>" +
      esc(e.title) +
      "</h2><h3>" +
      esc(e.name) +
      " × " +
      shops[e.id][0] +
      "</h3><p>" +
      esc(e.story) +
      '</p><div class="actions">' +
      btn("Visit shop", "detail(" + e.id + ")", "pill") +
      "</div>",
  );
}

const submissionLink =
  '<a class="primary submitLink" href="https://forms.gle/zVvwshYxtg119udq9" target="_blank" rel="noopener noreferrer">Submit a creation ↗</a>';
function showdown() {
  const { first, second, last, end, title } = season;
  const tabs = (
    ongoing
      ? ["Overview", "Participate", "Gallery & voting", "Results"]
      : past
        ? ["Overview", null, "Exhibition archive", "Results"]
        : ["Overview", null, "Design ideas", "Results"]
  )
    .map((label, i) =>
      label
        ? btn(label, "show(" + i + ")", phase === i ? "primary" : "pill")
        : "",
    )
    .join("");
  const head = `<div class="banner themeBanner"><strong>Heritage Showdown · Season ${season.id}</strong><h1>${title}</h1><p>${themeQuestion}</p></div><div class="actions tabs">${tabs}</div>`;
  if (phase === 3) return head + results();
  if (phase === 0 || (!ongoing && phase !== 2))
    return (
      head +
      `
 ${winner ? `<div class="awardStrip">${awardMark()}<strong>${winner.title} · ${winner.name} × ${shops[winner.id][0]}</strong>${btn("View winner", "show(3)", "quiet")}</div>` : ""}
 <div class="split exhibit"><div class="themeStory"><h2>The theme</h2><p>${themeStory}</p>
 <p class="themeExample">${themeExample}</p>
 <p>${ongoing ? "Heritage Showdown is a design competition. Make a piece at a workshop or with a trail shop, then enter it for a chance to exhibit. No passport stamps required." : participationNote}</p>
 <div class="actions">${btn(ongoing ? "Find a workshop" : "Browse workshops", "go(1)") + (ongoing ? btn("How to enter", "show(1)", "pill") : btn("View seasons", "archive()", "pill"))}</div>
 </div>
 <div class="shopWindow"><div class="windowArt">${samples.map((e, i) => btn(photo(e), "entryDetail(" + i + ")", "windowPiece", "View " + e.title)).join("")}</div>
 <div><small>1–25 ${last} ${season.year}</small><h2>In the shop windows</h2><p>${past ? "The exhibition has closed. Revisit the pieces and the stories behind them in the gallery." : ongoing ? "Selected pieces go on display at the shops where they were made. Read each maker’s story and vote for your favourite." : "Selected gifts will go on display in the shops that inspired them. Explore a few ideas before the season begins."}</p>${btn(past ? "Browse the archive" : ongoing ? "Find exhibits & vote" : "Explore design ideas", "show(2)", "pill")}</div></div></div>
 ${past ? "" : `<ol class="eventDates"><li>${first} · Meet a maker</li><li>1–20 ${second} · Submit your piece</li><li>1–25 ${last} · Visit and vote</li><li>${end} · People’s choice results</li></ol>`}`
    );
  if (phase === 1)
    return (
      head +
      `
 <div class="split"><div><h2>Enter your creation</h2><p>${brief}</p><h3>Make it with a shop</h3><p>Bring a workshop piece or develop your idea directly with a maker. Agree on where the piece can be displayed from 1–25 ${last}.</p>
 ${btn("Browse workshops", "go(1)", "pill")}
 <h3>Submit by 20 ${second}</h3><p>Prepare a photo, your shop’s name and a short story about what inspired you.</p>${submissionLink}<small>Opens Google Forms in a new tab</small></div>
 <div><h2>Meet the makers</h2>${all.map(place).join("")}</div></div>`
    );
  return (
    head +
    `<h2>${past ? "Exhibition archive" : ongoing ? "Visit the exhibition" : "Design ideas"}</h2>${ongoing ? `<p>1–25 ${last} ${season.year} · Follow the addresses to see the pieces in person.</p><p role="status" class="ballot">${state.votes.length ? "Your vote goes to “" + esc(entries()[state.votes[0]].title) + "”. Choose another piece to change it." : "Choose one favourite this season. You can change your vote."} Your choice is saved in this browser.</p>` : `<p>${participationNote} ${past ? "Voting is closed." : "Entries and voting are not yet open."}</p>`}
 <div class="gallery">${entries()
   .map((e, i) => {
     const voted = state.votes.includes(i);
     return `<article>${photo(e)}${e === winner ? awardMark() : ""}<h2>${esc(e.title)}</h2><small>${esc(e.name)} × ${shops[e.id][0]}</small>${btn(shops[e.id][1] + " · Directions", "detail(" + e.id + ")", "quiet")}<p>${esc(e.story)}</p>
 <div class="actions">${(ongoing ? btn(voted ? "✓ Voted · Withdraw" : state.votes.length ? "Switch vote" : "Vote", "vote(" + i + ")", voted ? "primary" : "pill") : "") + btn("View", "entryDetail(" + i + ")", "quiet")}</div></article>`;
   })
   .join("")}</div>`
  );
}
