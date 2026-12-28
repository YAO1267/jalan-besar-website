const views = [
  [
    14,
    "Jalan Besar, Singapore",
    "Shop_Houses_Along_Jalan_Besar_Road_-_0825.jpg",
    "33Loading",
    "4.0",
    "Buses passing shophouses beneath high-rise blocks",
  ],
  [
    4,
    "Shutters along Jalan Besar",
    "Detail_of_a_pink_facade,_along_Jalan_Besar_(13762055685).jpg",
    "Nicolas Lannuzel",
    "2.0",
    "Turquoise shutters on a pink facade",
  ],
  [
    123,
    "123 Jalan Besar",
    "Shophouse,_123_Jalan_Besar_(73239).jpg",
    "Kbseah",
    "4.0",
    "Decorated three-storey shophouse",
  ],
  [
    0,
    "Jalan Besar, Jan 2006",
    "Jalan_Besar,_Jan_06.JPG",
    "Sengkang",
    null,
    "Traffic along Jalan Besar in January 2006",
  ],
];
let frame = 0;
function credits(stop) {
  modal(
    "<h2>Street photography</h2>" +
      views
        .map(
          ([, label, file, author, v]) =>
            `<p><a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank" rel="noopener">${label}</a> by ${author}<br>${v ? `<a href="https://creativecommons.org/licenses/by-sa/${v}/">CC BY-SA ${v}</a>` : "Free use for any purpose"}</p>`,
        )
        .join("") +
      "<small>From Wikimedia Commons. Resized, converted to WebP and cropped for display under the respective licences.</small>" +
      (stop === undefined
        ? ""
        : btn("Back to shop", "detail(" + stop + ")", "pill")),
  );
}
function changeFrame(step) {
  frame = (frame + step + views.length) % views.length;
  const [id, label, , , , alt] = views[frame];
  $("#street").src = "assets/" + id + ".webp";
  $("#street").alt = alt;
  $("#caption").textContent = "0" + (frame + 1) + " / 04　" + label;
}
const facade = `<svg viewBox="0 0 64 54" aria-hidden="true" width="46" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 52V14h52v38M2 52h60M3 13h58M9 10h46M14 10V6h10V3h16v3h10v4M6 32h52M7 28h50M15 52V39h11v13m10 0V39h13v13"/><path stroke-width="6" d="M16 18v8m10-8v8m12-8v8m10-8v8"/></svg>`;
const motifs = [
  '<path d="M-38-15h63v29q0 19-31 19t-32-19zM25-10q35-4 0 27M-45 39h80M-21-25q-9-9 0-18M4-25q-9-9 0-18"/>',
  '<path d="M-37-36h74v56L0 42l-37-22zM-37-18h74"/><path stroke-dasharray="4 6" stroke-width="2" d="M-30-32v48L0 34l30-18v-48M-33-24h66"/><path d="M-16 1h32M-12 9h24M-7 17H7"/>',
  '<rect x="-49" y="-32" width="98" height="64" rx="6"/><rect x="-39" y="-23" width="78" height="36" rx="5"/><circle cx="-22" cy="-5" r="8"/><circle cx="22" cy="-5" r="8"/><path d="M-28 32l5-11h46l5 11M-8-5H8"/>',
  '<path d="M-45-5h90Q35 32 0 32T-45-5M-19 38h38M-10-7l41-36M3-7l42-29M-28-13q-12-9 0-22M-14-13q-12-9 0-22"/>',
  '<path d="M-34-19h68l6 58h-80zM-17-19q0-46 34 0"/><path d="M-15 24l17-17a10 10 0 0 1 10-11L8 3l6 5 7-5q0 12-12 11L-8 30z" stroke-width="3"/>',
];
function art(i, cls = "art") {
  const seal = cls === "seal",
    bg = ["#ffcf54", "#ffa797", "#91cbd7", "#ffc2a9", "#b3ce95"][i];
  return `<svg class="${cls}" viewBox="${seal ? "-58 -58 116 116" : "-100 -65 200 130"}" style="background:${seal ? "transparent" : bg}" aria-hidden="true"><g transform="rotate(${[5, -9, 10, -6, 8][i]})" stroke="${seal ? "currentColor" : "#123880"}" stroke-width="5" stroke-linejoin="round" fill="${seal ? "none" : "#fff9e9"}">${motifs[i]}</g></svg>`;
}
function streetNote(i) {
  const [id, label, , , , alt] = views[[0, 1, 2, 1, 0][i]];
  return `<div class="streetNote"><img src="assets/${id}.webp" alt="${alt}">${art(i, "badge")}</div><small>Neighbourhood view · ${label} ${btn("Credits", "credits(" + i + ")", "quiet")}</small>`;
}
