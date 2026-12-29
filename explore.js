const frontages = {
  "150 Tyrwhitt Road": [439272342, 3, 4, "coffee", 11.5],
  "298 Jalan Besar": [439272371, 2, 1, "fashion", 16],
  "320 Jalan Besar": [769637283, 2, 3, "music", 9.4],
  "67 Maude Road": [736430156, 0, 1, "food", 12.5],
  "327 Jalan Besar": [439272332, 3, 4, "tools", 11.5],
};
function nearestLane(lanes, x, z, name) {
  let best = { dist: Infinity };
  for (const l of lanes) {
    if (name && l.name !== name) continue;
    const t = Math.max(
      -l.length / 2,
      Math.min(l.length / 2, (x - l.x) * l.c - (z - l.z) * l.s),
    );
    const X = l.x + t * l.c,
      Z = l.z - t * l.s,
      dist = Math.hypot(X - x, Z - z);
    if (dist < best.dist) best = { x: X, z: Z, dist, l };
  }
  return best;
}
function geography() {
  const project = ([lat, lon]) => [
    (lon - 103.859) * 111166,
    (1.31 - lat) * 111195,
  ];
  const lanes = [];
  for (const [name, type, path] of roads) {
    if (
      ![
        "primary",
        "secondary",
        "tertiary",
        "residential",
        "unclassified",
        "living_street",
      ].includes(type)
    )
      continue;
    for (let i = 1; i < path.length; i++) {
      const [u, v] = project(path[i - 1]),
        [r, t] = project(path[i]),
        x = (u + r) / 2,
        z = (v + t) / 2;
      if (Math.abs(x) > 330 || Math.abs(z) > 405) continue;
      const angle = Math.atan2(v - t, r - u),
        length = Math.hypot(u - r, v - t);
      if (length > 0.1)
        lanes.push({
          name,
          x,
          z,
          length,
          angle,
          c: Math.cos(angle),
          s: Math.sin(angle),
          width: name === "Jalan Besar" ? 15 : type === "primary" ? 13 : 8.6,
        });
    }
  }
  const stores = shops.map((shop, i) => {
    const [id, b, e, kind, h] = frontages[shop[1]],
      g = plots.find((r) => r[0] === id)[2];
    const [u, v] = g[b],
      [r, t] = g[e],
      x = (u + r) / 2,
      z = (v + t) / 2,
      street = shop[1].replace(/^\d+ /, "");
    const road = nearestLane(lanes, x, z, street);
    let a = Math.atan2(v - t, r - u);
    if ((road.x - x) * Math.sin(a) + (road.z - z) * Math.cos(a) < 0)
      a += Math.PI;
    return {
      i,
      id,
      kind,
      x,
      z,
      a,
      street,
      h,
      w: Math.hypot(r - u, t - v),
      road,
    };
  });
  return { stores, lanes };
}
let fresh = false,
  stage,
  flat = false,
  searchText = "",
  selected = 0,
  keepCamera = null,
  touring = false,
  paused = false;
function queryStores() {
  const q = searchText.toLowerCase().trim();
  return stops().filter((i) =>
    shops[i].slice(0, 3).join(" ").toLowerCase().includes(q),
  );
}
function updateSearch(value) {
  searchText = value;
  const ids = queryStores();
  document
    .querySelectorAll("[data-stop]")
    .forEach((el) => (el.hidden = !ids.includes(+el.dataset.stop)));
  if (!ids.includes(selected) && !$("#focusStop").hidden) leaveStop();
  $("#emptyStops").hidden = ids.length > 0;
  if (flat) {
    map?.remove();
    mapEvents();
  } else stage?.draw();
}
function viewMap(toggle) {
  flat = toggle;
  go(0);
}
function resetTour() {
  fresh = true;
  touring = false;
  paused = false;
  keepCamera = null;
  searchText = "";
}
function chooseStop(i) {
  selected = i;
  if (!flat && !stage) return detail(i);
  paused = false;
  stage?.visit(i);
  const j = sessions.findIndex((s) => s[0] === i),
    k = entries().findIndex((e) => e.id === i);
  const done = state.stamps.includes(i);
  const [pic, , , , , alt] = views[[0, 1, 2, 1, 0][i]];
  $("#focusStop").innerHTML =
    `<div class="row"><small>Stop ${i + 1} · ${shops[i][2]}</small>${btn(icon(8), "leaveStop()", "quiet", "Close details")}</div>
  <h2>${shops[i][0]}</h2>
  <div class="stampCall">${art(i, "seal")}<div>${stampAction(i, "Start stamp challenge")}<small>${!ongoing ? participationNote : done ? "Stamp collected" : "Answer a question at this stop"}</small></div></div>
  <div class="actions">${j < 0 ? "" : btn("View workshop", "book(" + j + ")", "quiet")}${k < 0 ? "" : btn("View creation", "entryDetail(" + k + ")", "quiet")}</div>`;
  const note = $("#stopNote");
  note.innerHTML = `<div class="row"><strong>${shops[i][0]}</strong>${btn(icon(8), "leaveStop()", "link", "Close stop")}</div>
  <div class="noteStory"><img src="assets/${pic}.webp" alt="Neighbourhood view · ${alt}"><p>${shops[i][3]}</p></div>
  <div class="noteLinks">${btn("Story & directions", "detail(" + i + ")", "quiet")}<a target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${sites[i]}">Street View ↗</a></div>
  <div class="mobileStamp">${stampAction(i, "Start stamp challenge")}</div>`;
  note.hidden = false;
  note.scrollTop = 0;
  $("#focusStop").hidden = false;
  $("aside").scrollTop = 0;
  $(
    innerWidth <= 800
      ? "#stopNote .mobileStamp button"
      : "#focusStop .stampCall button",
  ).focus({ preventScroll: true });
  document
    .querySelectorAll("[data-stop]")
    .forEach((e) => e.classList.toggle("selected", +e.dataset.stop === i));
  if (innerWidth <= 800) window.scrollTo(0, 0);
  tourBar();
}
function leaveStop() {
  $("#stopNote").hidden = true;
  $("#focusStop").hidden = true;
  $(".terrain canvas")?.focus({ preventScroll: true });
  document
    .querySelectorAll("[data-stop]")
    .forEach((e) => e.classList.remove("selected"));
  if (touring) endTour();
}
function tourBar() {
  const bar = $("#tour");
  if (!bar) return;
  bar.hidden = !touring;
  if (!touring) return;
  const j = route.indexOf(selected);
  bar.innerHTML =
    btn("‹", "tourStep(-1)", "link", "Previous stop") +
    `<span>${j + 1} / ${route.length}</span>` +
    btn("›", "tourStep(1)", "link", "Next stop") +
    btn(paused ? "Resume" : "Pause", "togglePause()", "link") +
    btn("Exit", "endTour()", "link");
  bar.firstElementChild.disabled = j === 0;
  bar.children[2].disabled = j === route.length - 1;
}
function togglePause() {
  paused = !paused;
  if (paused) stage.cancel();
  else stage.visit(selected);
  tourBar();
}
function tourStep(n) {
  paused = false;
  chooseStop(route[route.indexOf(selected) + n]);
}
function beginTour() {
  if (!stage) return;
  updateSearch("");
  $("aside input").value = "";
  touring = true;
  paused = false;
  chooseStop(route[0]);
}
function endTour() {
  touring = false;
  paused = false;
  tourBar();
  stage?.cancel();
}
function explore() {
  const ids = stops();
  return `<div class="explore"><aside><div id="focusStop" hidden></div><div class="row"><h1>${filter === 3 ? "Your trail" : "Explore"}</h1>${btn("Plan a trail", "plan()")}</div>
 <p>Jalan Besar · ${state.stamps.length} of ${shops.length} stamps ${flat ? "" : btn("Fit stops", "stage?.fit()", "quiet fit")}</p>
 <input type="search" aria-label="Search stops" placeholder="Find a shop, street or trade" oninput="updateSearch(this.value)" value="${esc(searchText)}">
 <div class="actions">${filter === 3 ? btn("Clear", "resetTour();route=[];filter=0;go(0)", "pill") + (flat ? "" : btn("Start guided tour", "beginTour()")) : ["All stops", "Workshops", "Unvisited"].map((a, i) => btn(a, "resetTour();filter=" + i + ";go(0)", filter === i ? "primary" : "pill")).join("")}</div>
 ${ids.map((i, j) => `<div data-stop="${i}" onmouseenter="stage?.highlight(${i})" onmouseleave="stage?.highlight(-1)">${place(i).replace("detail(", "chooseStop(")}${filter === 3 ? walk(i, route[j - 1]) : ""}</div>`).join("")}
 <p id="emptyStops" hidden>${ids.length ? "No matches. Try another street or trade." : btn("View passport", "go(2)")}</p>
 <p>${btn("Street photographs", "streetGallery()", "quiet")}</p>
 </aside>
 <section class="terrain"><section id="stopNote" aria-label="Shop story and directions" hidden></section>${
   flat
     ? '<div id="map" aria-label="Street map"></div>'
     : `<canvas tabindex="0" aria-label="Jalan Besar 3D. Arrows to move, Shift and arrows to turn."></canvas><div id="markers"></div>
 <div id="modes">${["Overview", "Walk"].map((name, i) => btn(name, "stage?.mode(" + i + ")", "link")).join("")}</div>
 <div id="tools">${[
   ["↺", "Reset view"],
   ["+", "Zoom in"],
   ["−", "Zoom out"],
   ["↷", "Rotate"],
   ["↕", "Tilt"],
 ]
   .map(([k, l], i) => btn(k, "stage?.control(" + i + ")", "link", l))
   .join("")}</div>
 <div id="tour" hidden></div>
 <div id="help">Preparing the street…</div><small id="osm"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · OneMap</small>`
 }
 ${btn(flat ? "3D view" : "2D map", "viewMap(" + !flat + ")", "mapSwitch")}</section></div>`;
}
async function mountExplore() {
  const host = $(".terrain");
  if (flat) {
    touring = false;
    updateSearch(searchText);
    return;
  }
  try {
    if (!window.THREE)
      await new Promise((resolve, reject) => {
        const js = document.createElement("script");
        js.onload = resolve;
        js.onerror = reject;
        js.src = "assets/three.min.js";
        document.head.append(js);
      });
    if (!host.isConnected) return;
    if (fresh) {
      keepCamera = null;
      fresh = false;
      selected = stops()[0] ?? 0;
    }
    stage = createStage(host);
    updateSearch(searchText);
    if (touring && route.includes(selected)) chooseStop(selected);
  } catch (err) {
    console.warn("3D unavailable", err);
    if (host.isConnected) viewMap(true);
  }
}
