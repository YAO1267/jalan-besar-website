const stampCount = () => state.stamps.length;
function craft(j, product = false) {
  return `<div class="craft" role="img" aria-label="AI concept · ${sessions[j][1]} ${product ? "creation" : "workshop"}" style="background-position:${j * 50}% ${product ? 100 : 0}%"></div>`;
}
const show = (i) => {
  phase = i;
  go(3);
};
function archive() {
  modal(
    `<h2>Seasons</h2><p>${season.period}</p>${btn("Season " + season.id + " — " + season.title, "go(5)")}<h3>Previous seasons</h3><p>This is the first edition. Past trails and winning work will appear here after the season ends.</p>`,
  );
}
function photoButtons() {
  return `<div class="actions">${btn("←", "changeFrame(-1)", "pill", "Previous photograph") + btn("→", "changeFrame(1)", "pill", "Next photograph") + btn("Photo credits", "credits()", "quiet")}</div>`;
}
function cover() {
  return `<section class="hero">
 <img class="back" fetchpriority="high" src="assets/arcade.webp" alt="">
 <div class="title"><div>${season.city}　 /　${season.period}</div><h1>${season.title.replace(" Through", "<br>Through")}</h1><div class="actions">${btn("Explore the trail", "go(0)") + btn("Heritage Showdown ↗", "show(0)", "link")}</div></div>
 <div class="heroFoot">${btn("↓　Walk through time", "document.getElementById('timewalk').focus({preventScroll:true});document.getElementById('timewalk').scrollIntoView()", "link")}<small>AI campaign artwork</small></div></section>
 <section id="timewalk" tabindex="-1" class="chapter"><div><h2>Along Jalan Besar</h2><p>Start with the traffic in January 2006. Look up at the shutters and tiled façades in the next views. What would you recognise on foot?</p><p id="caption" aria-live="polite"></p>${photoButtons()}</div><img id="street" alt=""></section>
 <section class="chapter merchants"><img loading="lazy" src="assets/123.webp" alt="Decorated façade at 123 Jalan Besar"><div><h2>Five stops</h2><p>Meet the proposed trail partners.</p>${shops.map((_, i) => place(i)).join("")}<div class="actions">${btn("Plan a trail", "plan()")}</div></div></section>
 <section class="chapter dark"><div><h2>Three stamps,<br>one keepsake</h2><p>Answer a question at each stop and collect three stamps for a neighbourhood sticker pack.</p>${btn("Open passport", "go(2)")}</div><div class="folio">BESAR TRAILS<div>${art(0, "seal") + art(2, "seal") + art(3, "seal")}</div>Season ${season.id}　 /　${season.title}</div></section>
 <section class="chapter"><div id="demoPic">${craft(0)}</div><div><h2>Made in<br>Jalan Besar</h2><p>Workshops · AI concept previews</p>${sessions.map((s, j) => `<button class="place" onfocus="preview(${j})" onmouseenter="preview(${j})" onclick="book(${j})">${s[1]}${icon(5)}</button>`).join("")}<div class="actions">${btn("Browse workshops", "go(1)")}</div></div></section>
 <section class="chapter red"><div><h2>Heritage Showdown</h2><p>Reimagine a local trade with a maker. Enter a creation or vote for your favourites.</p>${btn("Discover the competition", "show(0)")}</div><div>${craft(1, true)}<small>Side A, Jalan Besar · AI concept</small></div></section>
 <section class="end"><h2>${stampCount() ? stampCount() + " stamps in your journal" : "Where will you begin?"}</h2>${btn(stampCount() ? "My journey" : "Explore Jalan Besar", stampCount() ? "go(4)" : "go(0)")}</section>`;
}
function preview(j) {
  $("#demoPic").innerHTML = craft(j);
}
function journey() {
  return `<h1>My journey</h1><section class="journal"><div><h2>Passport</h2><p>${stampCount()} of 5 collected · ${state.used ? "Sticker pack redeemed" : stampCount() >= 3 ? "Sticker pack unlocked" : 3 - stampCount() + " more for a sticker pack"}</p><div class="imprints">${state.stamps.map((i) => art(i, "seal")).join("")}</div>${btn("View passport", "go(2)")}</div>
 <div><h2>My workshops</h2>${sessions.map((s, j) => (state.books[j] ? `<p class="ticket">${btn(s[1], "book(" + j + ")", "quiet")}<br>${esc(state.books[j])}</p>` : "")).join("")}${btn("Browse workshops", "go(1)", "pill")}</div>
 <div><h2>Heritage Showdown</h2><p>${state.joined ? "Registered" : "Open to all"}</p>${state.entry ? btn("Submitted · " + esc(state.entry.title), "entryDetail(3)", "quiet") : ""}<p>${state.votes.length} votes cast</p>${state.votes.map((i) => btn(esc(entries()[i].title), "entryDetail(" + i + ")", "quiet")).join(" ")}<div class="actions">${btn("View Showdown", "show(0)")}</div></div></section>${btn("Reset demo", "resetDemo()", "quiet")}`;
}
function go(n = tab) {
  dlg.close();
  if (map) {
    map.remove();
    map = null;
  }
  tab = n;
  document.body.dataset.page = n;
  $("header").innerHTML =
    btn(facade + "Besar Trails", "go(5)", "logo") +
    btn("Season " + season.id + " ﹀", "archive()", "season") +
    "<nav>" +
    keys
      .slice(0, 4)
      .map((k, i) =>
        btn(
          icon(i) + k,
          i === 3 ? "show(0)" : "go(" + i + ")",
          i === n ? "active" : "",
        ),
      )
      .join("") +
    "</nav>" +
    btn(icon(4) + "My journey", "go(4)", "profile");
  const footer = `<footer>Student prototype · Sample activities saved in this browser ${btn("Photo credits", "credits()", "quiet")}${btn("Seasons", "archive()", "quiet")}</footer>`;
  $("main").innerHTML =
    n === 0
      ? explore()
      : (n === 5
          ? cover()
          : `<section class="page"><div class="edition">Season ${season.id}　 /　 ${season.title}　 /　 ${season.period}</div>${[null, workshops, passport, showdown, journey][n]()}</section>`) +
        footer;
  if (!n) mapEvents();
  if (n === 5) {
    frame = 3;
    changeFrame(0);
  }
  $("main").tabIndex = -1;
  $("main").focus({ preventScroll: true });
  scrollTo(0, 0);
}
go(5);
