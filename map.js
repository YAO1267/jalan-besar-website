let filter = 0,
  route = [],
  map;
const { sites } = season;
const all = shops.map((_, i) => i);
function stops() {
  return filter === 3
    ? route
    : all.filter(
        (i) =>
          filter === 0 ||
          (filter === 1 && sessions.some((a) => a[0] === i)) ||
          (filter === 2 && !state.stamps.includes(i)),
      );
}
function place(i) {
  return btn(
    `<span class="num">${state.stamps.includes(i) ? "✓" : i + 1}</span><span>${shops[i][0]}<small>${shops[i][1]} · ${shops[i][2]}</small></span>` +
      icon(5),
    "detail(" + i + ")",
    "place",
  );
}
function explore() {
  return `<div class="explore"><aside><div class="row"><h1>${filter === 3 ? "Your trail" : "Explore"}</h1>${btn("Plan a trail", "plan()")}</div>
 <p>Jalan Besar · ${state.stamps.length} of 5 stamps</p><div class="actions">${filter === 3 ? btn("Clear", "route=[];filter=0;go(0)", "pill") : ["All stops", "Workshops", "Unvisited"].map((a, i) => btn(a, "filter=" + i + ";go(0)", filter === i ? "primary" : "pill")).join("")}</div>
 ${
   stops()
     .map((i, j) => place(i) + (filter === 3 ? walk(i, route[j - 1]) : ""))
     .join("") || btn("View passport", "go(2)")
 }
 <p>${btn("Street photographs", "streetGallery()", "quiet")}</p><small>Proposed stops · Building locations only. Check entrances and opening hours before travelling.</small></aside>
 <section id="map" aria-label="Jalan Besar street map"></section></div>`;
}
function streetGallery() {
  modal(
    `<img id="street" alt=""><p id="caption" aria-live="polite"></p>${photoButtons()}`,
  );
  changeFrame(0);
}
function mapEvents() {
  map = L.map("map", {
    minZoom: 15,
    maxZoom: 19,
    scrollWheelZoom: false,
    preferCanvas: true,
    zoomSnap: 0.25,
    maxBounds: [
      [1.303, 103.851],
      [1.317, 103.867],
    ],
    zoomAnimation: false,
    fadeAnimation: false,
  });
  const ids = stops();
  function reset() {
    map.fitBounds(
      (ids.length ? ids : all).map((i) => sites[i]),
      { padding: [42, 54], maxZoom: 18, animate: false },
    );
  }
  reset();
  map.attributionControl
    .setPrefix(false)
    .addAttribution(
      '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> · OneMap',
    );
  const labels = {};
  for (const [name, type, pts] of roads) {
    const major = /primary|secondary|tertiary/.test(type);
    if (
      !major &&
      !["residential", "unclassified", "living_street"].includes(type)
    )
      continue;
    L.polyline(pts, {
      interactive: false,
      weight: major ? 10 : 5,
      color: name === "Jalan Besar" ? "#eec387" : "#fffef4",
    }).addTo(map);
    for (let i = 1; i < pts.length; i++) {
      let a = L.latLng(pts[i - 1]),
        b = L.latLng(pts[i]),
        mid = L.latLng((a.lat + b.lat) / 2, (a.lng + b.lng) / 2);
      if (mid.distanceTo([1.31, 103.859]) > 650) continue;
      let score = a.distanceTo(b) - mid.distanceTo([1.31, 103.859]) * 0.22;
      if (!labels[name] || labels[name].score < score)
        labels[name] = { a, b, mid, score, major };
    }
  }
  const names = L.layerGroup().addTo(map);
  function label() {
    names.clearLayers();
    const taken = [];
    for (const [name, { a, b, mid, major }] of Object.entries(labels).sort(
      (a, b) => Number(b[1].major) - Number(a[1].major),
    )) {
      const p = map.latLngToContainerPoint(mid);
      if (taken.some((t) => p.distanceTo(t) < 95)) continue;
      taken.push(p);
      let deg = (Math.atan((a.lat - b.lat) / (b.lng - a.lng)) * 180) / Math.PI;
      L.marker(mid, {
        interactive: false,
        keyboard: false,
        pane: "overlayPane",
        icon: L.divIcon({
          className: "road",
          iconSize: [0, 0],
          html: `<span style="transform:translate(-50%,-50%) rotate(${deg}deg)">${esc(name)}</span>`,
        }),
      }).addTo(names);
    }
  }
  label();
  map.on("zoomend", label);
  const pins = [];
  ids.forEach((i) => {
    const m = L.marker(sites[i], {
      title: shops[i][0],
      icon: L.divIcon({
        className: "pin",
        iconSize: [44, 44],
        iconAnchor: [22, 44],
        html: `<b data-n="${state.stamps.includes(i) ? "✓" : i + 1}">${state.stamps.includes(i) ? "✓" : i + 1}</b>`,
      }),
    })
      .addTo(map)
      .on("click", () => detail(i));
    pins.push([i, m]);
    m.getElement().setAttribute("aria-label", shops[i][0]);
  });
  // Leave the tip at the building. Fan the clickable labels away from nearby stops.
  function separate() {
    const placed = [];
    for (const [id, m] of pins) {
      const origin = map.latLngToLayerPoint(sites[id]);
      let candidate = origin;
      for (let d = 0; d <= 150; d += 5) {
        candidate = origin.add([d * (id === 4 || id === 1 ? -1 : 1), 0]);
        if (
          placed.every(
            (p) =>
              Math.abs(p.x - candidate.x) >= 46 ||
              Math.abs(p.y - candidate.y) >= 46,
          )
        )
          break;
      }
      placed.push(candidate);
      const shift = candidate.x - origin.x;
      m.getElement().style.marginLeft = shift - 22 + "px";
      m.getElement().style.setProperty("--arm", -shift + "px");
    }
  }
  separate();
  map.on("zoomend", separate);
  const resetBtn = L.DomUtil.create("button", "resetMap", map.getContainer());
  resetBtn.textContent = "Reset view";
  resetBtn.onclick = reset;
  L.DomEvent.disableClickPropagation(resetBtn);
}
function walk(i, from) {
  return `<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${sites[i]}${from == null ? "" : "&origin=" + sites[from]}">${from == null ? "Walking directions" : "Walk from " + shops[from][1]} & time ↗</a>`;
}
function plan() {
  modal(
    `<h2>Plan a trail</h2><label>Time available<select id="time"><option value="2">30 minutes · 2 stops</option><option value="3" selected>1 hour · 3 stops</option><option value="5">2 hours · 5 stops</option></select></label><label>Start with<select id="interest">${shops.map((a, i) => `<option value="${i}">${a[2]} — ${a[0]}</option>`).join("")}</select></label><p>Suggested stops by proximity. Check walking times in Google Maps.</p>${btn("Show my trail", "makeTrail()")}`,
  );
}
function makeTrail() {
  let i = +$("#interest").value;
  route = [i];
  while (route.length < +$("#time").value) {
    const dist = (j) => L.latLng(sites[i]).distanceTo(sites[j]);
    i = all
      .filter((j) => !route.includes(j))
      .sort((a, b) => dist(a) - dist(b))[0];
    route.push(i);
  }
  filter = 3;
  go(0);
}
function detail(i) {
  const a = shops[i],
    j = sessions.findIndex((x) => x[0] === i);
  modal(
    streetNote(i) +
      `<h2>${a[0]}</h2><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a[1] + ", Singapore")}">${a[1]} ↗</a><p>${a[3]}</p>
 <div class="actions">${walk(i)}<a target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${sites[i]}">Nearby Street View ↗</a></div>
 <div class="actions">${state.stamps.includes(i) ? btn("✓ In passport", "go(2)") : btn("Stamp challenge", "challenge(" + i + ")")}${j >= 0 ? btn("View workshop", "book(" + j + ")", "pill") : ""}</div>`,
  );
}
