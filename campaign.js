const stampCount = () => state.stamps.length;
function craft(j, product = false) {
  return `<div class="craft" role="img" aria-label="${sessions[j][1]} ${product ? "creation" : "workshop"}" style="background-position:${j * 50}% ${product ? 100 : 0}%"></div>`;
}
const show = (i) => {
  phase = i;
  go(3);
};
function archive() {
  modal(
    `<h2>Seasons</h2>${editions.map(([name], q) => `<a class="place editionLink" href="?season=0${q + 1}" ${q === quarter ? 'aria-current="page"' : ""}><span class="num">0${q + 1}</span><span>${name.replaceAll("|", " ")}<small>${calendar(q).status} · ${calendar(q).period}</small>${winners[q] ? `<small>Winner · ${winners[q].title}</small>` : ""}</span>${icon(q === quarter ? 11 : 5)}</a>`).join("")}`,
  );
}
function photoButtons() {
  return `<div class="actions">${btn("←", "changeFrame(-1)", "pill", "Previous photograph") + btn("→", "changeFrame(1)", "pill", "Next photograph") + btn("Photo credits", "credits()", "quiet")}</div>`;
}
const contents = [
  "The street",
  "Five stops",
  "Passport",
  "Workshops",
  "Showdown",
];
let stopEdition;
function cover() {
  const scenes = [
    [
      "Jalan Besar",
      "assets/14.webp",
      `<h3>Along Jalan Besar</h3><p>From the traffic in January 2006 to the painted shutters above the shops, browse four views of the neighbourhood.</p><p id="caption" aria-live="polite"></p>${photoButtons()}`,
      '<img id="street" alt="">',
    ],
    [
      "Five stops",
      "assets/123.webp",
      `<h3>Meet the makers</h3><p>Five stops, from the coffee counter to the hardware store.</p><div class="actions">${btn("Explore the trail", "go(0)") + btn("Plan a trail", "plan()", "pill")}</div>`,
      shops.map((_, i) => place(i)).join(""),
    ],
    [
      "Passport",
      "assets/arcade.webp",
      `<h3>Three stamps, one keepsake</h3><p>${ongoing ? "Answer a question at each stop and collect three stamps for a neighbourhood sticker pack." : participationNote}</p>${btn("Open passport", "go(2)")}`,
      `<div class="folio">BESAR TRAILS<div>${art(0, "seal") + art(2, "seal") + art(3, "seal")}</div><small>Season ${season.id} / ${season.title}</small></div>`,
    ],
    [
      "Workshops",
      craft(0),
      `<h3>Made in Jalan Besar</h3><p>${brief}</p>${sessions.map((s, j) => `<button class="place" onfocus="preview(${j})" onmouseenter="preview(${j})" onclick="book(${j})">${s[1]}${icon(5)}</button>`).join("")}<div class="actions">${btn("Browse workshops", "go(1)")}</div>`,
      `<div id="demoPic">${craft(0)}</div>`,
    ],
    [
      "Showdown",
      winner ? photo(winner) : craft(1, true),
      `<h3>Heritage Showdown</h3><p>${themeQuestion} ${ongoing ? "Enter a workshop piece for a chance to exhibit in a local shop." : participationNote}</p>${winner ? btn("View winner", "show(3)") : btn("Discover the competition", "show(0)")}`,
      `${winner ? photo(winner) : craft(1, true)}<small>${winner ? "People’s Choice · " + winner.title : samples[1].title}</small>`,
    ],
  ];
  return `<div class="editionCover"><section class="hero"><img class="mural" src="assets/${coverImage}.webp" fetchpriority="high" alt="">
 <div class="coverFrame"></div>
 <div class="heroFoot"><small>${season.city}</small>${btn("↓　Explore the season", "jumpTo(0)", "link")}<small>${season.period}</small></div></section>
 <h1 class="mast"><button onclick="jumpTo(-1)" aria-label="${season.title} — back to cover">${heading.split("|").join("<br> ")}</button></h1>
 <div class="directory" role="navigation" aria-label="Season chapters"><div class="dates">${season.status} · ${season.period}</div>${contents.map((name, i) => `<button onclick="jumpTo(${i})" aria-controls="story${i}">${name}<span>0${i + 1}</span></button>`).join("")}</div></div>
 ${scenes
   .map(
     (
       [title, picture, left, right],
       i,
     ) => `<section class="story" id="story${i}" tabindex="-1"><div class="plate">${i < 3 ? `<img src="${picture}" alt="">` : picture}<small>${i < 2 ? btn("Image credits", "credits()", "link") : ""}</small></div><h2>${title}</h2>
 <div class="spreadBody"><div>${left}</div><div>${right}</div></div></section>`,
   )
   .join("")}
 <section class="end"><h2>${stampCount() ? stampCount() + " stamps in your journal" : "Where will you begin?"}</h2><div class="actions">${btn(stampCount() ? "View my journey" : "Explore Jalan Besar", stampCount() ? "go(4)" : "go(0)") + btn("Back to top", "jumpTo(-1)", "quiet")}</div></section>`;
}
const still = matchMedia("(prefers-reduced-motion: reduce)");
function jumpTo(i) {
  const el = i < 0 ? $("main") : $("#story" + i);
  el.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: still.matches ? "instant" : "smooth" });
}
function startEdition() {
  const root = $(".editionCover"),
    mast = $(".mast"),
    index = $(".directory"),
    hero = $(".hero"),
    sections = [...document.querySelectorAll(".story")];
  const items = [...index.querySelectorAll("button")];
  const paper = [
    ...document.querySelectorAll(
      "#story0 .spreadBody,#story1 .spreadBody,#story3 .spreadBody",
    ),
  ];
  const labels = [
    mast.querySelector("button"),
    index.firstElementChild,
    ...items,
  ];
  let raf = 0;
  function paint() {
    raf = 0;
    const wide = innerWidth > 980 && innerHeight > 640;
    const y = Math.max(0, scrollY),
      h = hero.offsetHeight;
    const t = Math.min(1, y / (h * 0.38));
    const progress = still.matches ? Number(t > 0.5) : t * t * (3 - 2 * t);
    const current = sections.findLastIndex(
      (el) => el.getBoundingClientRect().top <= innerHeight * 0.48,
    );
    items.forEach((el, i) => {
      if (i === current) el.setAttribute("aria-current", "location");
      else el.removeAttribute("aria-current");
    });
    root.style.setProperty("--fold", progress);
    if (wide) {
      for (const [el, top, scale] of [
        [mast, 88, 0.47],
        [index, h - 225, 0.68],
      ]) {
        const dx = innerWidth * 0.023 - el.offsetLeft,
          dy = top - el.offsetTop;
        el.style.transform = `translate3d(${dx * progress}px,${dy * progress}px,0) scale(${1 + (scale - 1) * progress})`;
      }
    } else {
      mast.style.transform = index.style.transform = "";
    }
    const bounds = paper.map((node) => node.getBoundingClientRect());
    const light = labels.map((node) => {
      const { top, height } = node.getBoundingClientRect();
      return (
        wide &&
        bounds.some(
          (r) => r.top < top + height / 2 && r.bottom > top + height / 2,
        )
      );
    });
    labels.forEach((node, i) => node.classList.toggle("ink", light[i]));
    document.body.classList.toggle("reading", y > h * 0.45);
    document.body.classList.toggle(
      "atEnd",
      $(".end").getBoundingClientRect().top < h * 0.78,
    );
  }
  function queue() {
    if (!raf) raf = requestAnimationFrame(paint);
  }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  still.addEventListener("change", queue);
  paint();
  return () => {
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    still.removeEventListener("change", queue);
    cancelAnimationFrame(raf);
    document.body.classList.remove("reading", "atEnd");
  };
}
function preview(j) {
  $("#demoPic").innerHTML = craft(j);
}
function journey() {
  return `<h1>My journey</h1><section class="journal"><div><h2>Passport</h2><p>${stampCount()} of 5 collected · ${!ongoing ? season.status : state.used ? "Sticker pack redeemed" : stampCount() >= 3 ? "Sticker pack unlocked" : 3 - stampCount() + " more for a sticker pack"}</p><div class="imprints">${state.stamps.map((i) => art(i, "seal")).join("")}</div>${btn("View passport", "go(2)")}</div>
 <div><h2>My workshops</h2>${sessions.map((s, j) => (state.books[j] ? `<p class="ticket">${btn(s[1], "book(" + j + ")", "quiet")}<br>${esc(state.books[j])}</p>` : "")).join("")}${btn("Browse workshops", "go(1)", "pill")}</div>
 <div><h2>Heritage Showdown</h2><p>${season.title}</p>${state.entry ? btn("Saved creation · " + esc(state.entry.title), "entryDetail(3)", "quiet") : ""}<p>${state.votes.length ? "Your vote" : ongoing ? "No vote yet" : participationNote}</p>${state.votes.map((i) => btn(esc(entries()[i].title), "entryDetail(" + i + ")", "quiet")).join(" ")}<div class="actions">${btn("View Showdown", "show(0)")}</div></div></section>${btn("Reset progress", "resetDemo()", "quiet")}`;
}
function go(n = tab) {
  stopEdition?.();
  stopEdition = null;
  dlg.close();
  if (map) {
    map.remove();
    map = null;
  }
  stage?.dispose();
  stage = null;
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
  const footer = `<footer>Your progress is saved in this browser. ${btn("Photo credits", "credits()", "quiet")}${btn("Seasons", "archive()", "quiet")}</footer>`;
  $("main").innerHTML =
    n === 0
      ? explore()
      : (n === 5
          ? cover()
          : `<section class="page"><div class="edition">Season ${season.id} · ${season.status}　 /　 ${season.period}</div>${[null, workshops, passport, showdown, journey][n]()}</section>`) +
        footer;
  if (!n) mountExplore();
  if (n === 5) {
    frame = 3;
    changeFrame(0);
  }
  $("main").tabIndex = -1;
  $("main").focus({ preventScroll: true });
  scrollTo(0, 0);
  if (n === 5) stopEdition = startEdition();
}
if (location.hash === "#exhibition") show(2);
else if (location.hash === "#results") show(3);
else go(5);
