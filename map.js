// Orthographic street model. World coordinates are illustrative.
let angle = 0.52,
  zoom = 1,
  dx = 0,
  dy = 0,
  route = [],
  filter = 0;
const sites = [
  [-104, -155],
  [65, -56],
  [65, -154],
  [-114, 62],
  [93, 136],
];
const colours = ["#397560", "#c36b55", "#477995", "#be553d", "#bd8230"];
function draw() {
  const canvas = document.querySelector("canvas");
  if (!canvas) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(devicePixelRatio, 2);
  canvas.width = w * d;
  canvas.height = h * d;
  const c = canvas.getContext("2d"),
    s = Math.min(w / 418, (h - 85) / 326) * zoom;
  c.scale(d, d);
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  const depth = (x, y) => x * sin + y * cos;
  const P = (x, y, z = 0) => [
    w / 2 + dx + (x * cos - y * sin) * s,
    h * 0.53 + 20 + dy + (depth(x, y) * 0.71 - z) * s,
  ];
  function poly(fill, points, stroke) {
    c.beginPath();
    points.forEach((p) => c.lineTo(...P(...p)));
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 0.6;
      c.stroke();
    }
  }
  function rect(x, y, a, b, col, z = 0) {
    poly(col, [
      [x, y, z],
      [x + a, y, z],
      [x + a, y + b, z],
      [x, y + b, z],
    ]);
  }
  function line(a, b, col, width, dash = []) {
    c.beginPath();
    c.moveTo(...P(...a));
    c.lineTo(...P(...b));
    c.strokeStyle = col;
    c.lineWidth = width * s;
    c.setLineDash(dash.map((v) => v * s));
    c.stroke();
    c.setLineDash([]);
  }
  function oval(x, y, z, r, col, ratio = 1) {
    c.beginPath();
    c.ellipse(...P(x, y, z), r * s, r * s * ratio, 0, 0, 7);
    c.fillStyle = col;
    c.fill();
  }
  const objects = [];
  function add(x, y, fn) {
    let [u, v] = P(x, y);
    if (u > -120 * s && v > -90 * s && u < w + 120 * s && v < h + 110 * s)
      objects.push([depth(x, y), fn]);
  }
  function tree(x, y, r) {
    oval(x + 4, y + 3, 0, r * 1.15, "#53724833", 0.63);
    add(x, y, () => {
      line([x, y, 0], [x, y, 13], "#826447", 1.7);
      oval(x, y, 13, r, "#559468", 1.17);
      oval(x - 1, y, 16, r * 0.92, "#84b66e");
      oval(x - 2, y, 19, r * 0.68, "#a9cb76");
    });
  }
  function house(x, y, a, b, k, id) {
    const z = id >= 0 ? [27, 35, 29, 24, 33][id] : 16 + (k % 4) * 4,
      front =
        id >= 0
          ? colours[id]
          : ["#edcb99", "#d6dfcb", "#f9e0be", "#ebbea2", "#b7d5ce"][k % 5];
    const roof =
      id >= 0 ? "#b34e32" : ["#d88562", "#dc926d", "#cd7559", "#d59877"][k % 4];
    rect(x + 7, y + 5, a, b, "#78653d35");
    add(x + a / 2, y + b / 2, () => {
      function wall(X, Y, U, V, shade) {
        const pt = (t, H) => [X + t * U, Y + t * V, H];
        const panel = (l, r, h, H, f) =>
          poly(f, [pt(l, h), pt(r, h), pt(r, H), pt(l, H)]);
        panel(0, 1, 0, z, front);
        panel(0, 1, 0, 2, "#b19979");
        const bays = id >= 0 ? 2 + (id % 3) : 2 + (k % 2);
        for (let i = 0; i < bays; i++) {
          let t = (i + 0.5) / bays;
          panel(t - 0.115, t + 0.115, 1, 11, "#fff3cf");
          panel(t - 0.09, t + 0.09, 1, 10, "#425c54");
          panel(t - 0.11, t + 0.11, z - 10, z - 2, "#fff5d2");
          panel(t - 0.085, t + 0.085, z - 9, z - 3, "#4b7569");
          panel(t - 0.009, t + 0.009, z - 9, z - 3, "#e6e1bb");
        }
        panel(0, 1, 11, 14, "#fff4d8");
        for (let i = 0; i < 9; i += 2)
          panel(i / 9, (i + 1) / 9, 11, 14, id >= 0 ? front : "#c26b48");
        panel(0, 1, z - 1, z, "#fff3cf");
        if (shade) panel(0, 1, 0, z, "#3c392822");
      }
      wall(x, y + (cos > 0 ? b : 0), a, 0, false);
      wall(x + (sin > 0 ? a : 0), y, 0, b, true);
      if (k % 4 === 1 || id === 0 || id === 4) {
        rect(x, y, a, b, front, z);
        rect(x + 2, y + 2, a - 4, b - 4, "#a0a6a4", z + 0.3);
        rect(x + 5, y + 4, 8, 10, "#fff9e9", z + 1);
        return;
      }
      const ridge = [
        [x - 1, y + b / 2, z + 7],
        [x + a + 1, y + b / 2, z + 7],
      ];
      poly(front, [
        [x + (sin > 0 ? a : 0), y, z],
        [x + (sin > 0 ? a : 0), y + b, z],
        ridge[sin > 0 ? 1 : 0],
      ]);
      for (let side of [0, 1]) {
        let Y = y + (side ? b + 1 : -1);
        poly(
          side ? roof : "#edac81",
          [[x - 1, Y, z], [x + a + 1, Y, z], ridge[1], ridge[0]],
          "#99583688",
        );
        for (let i = 1; i < a; i += 3)
          line([x + i, Y, z], [x + i, y + b / 2, z + 7], "#74392233", 0.65);
      }
      line(...ridge, "#ffcf97", 1.4);
    });
  }
  c.fillStyle = "#d5d2bf";
  c.fillRect(0, 0, w, h);
  for (let i = -5; i < 5; i++)
    for (let j = -5; j < 5; j++) {
      const X = i * 224,
        Y = j * 204;
      let [u, v] = P(X + 112, Y + 102);
      if (u < -200 * s || u > w + 200 * s || v < -170 * s || v > h + 190 * s)
        continue;
      rect(X + 17, Y + 17, 190, 170, "#fff8e4");
      rect(X + 20, Y + 20, 184, 164, "#ede8d5");
      rect(X + 26, Y + 27, 172, 150, "#cddfae");
      line([X + 19, Y], [X + 205, Y], "#fff9e6", 1.6, [9, 6]);
      line([X, Y + 20], [X, Y + 184], "#fff9e6", 1.6, [9, 6]);
      for (let n = -11; n <= 11; n += 4) {
        rect(X + n, Y + 19, 2, 7, "#fffbea");
        rect(X + 19, Y + n, 7, 2, "#fffbea");
      }
      for (let r = 0; r < 3; r++)
        for (let q = 0; q < 5; q++) {
          const x = X + 31 + q * 32,
            y = Y + 31 + r * 53,
            k = Math.abs(i * 17 + j * 13 + r * 3 + q);
          let id = sites.findIndex(
            ([a, b]) => Math.abs(a - x - 15) < 17 && Math.abs(b - y - 18) < 25,
          );
          if (id < 0 && (r === 1 || k % 7 === 0 || k % 11 === 3)) {
            tree(x + 9, y + 13, 8);
            tree(x + 23, y + 19, 6);
            continue;
          }
          house(x, y, 31, 35, k, id);
        }
      for (let n = 0; n < 4; n++) {
        tree(X + 23, Y + 36 + n * 43, 6);
        tree(X + 198, Y + 48 + n * 41, 7);
        tree(X + 47 + n * 43, Y + 177, 5);
      }
      rect(X + 7, Y + 73, 6, 14, "#f5f1df");
      rect(X + 7, Y + 76, 6, 7, "#80a2a1");
    }
  function road(x, y, vertical, text) {
    c.save();
    c.translate(...P(x, y));
    let a = Math.atan2((vertical ? cos : sin) * 0.71, vertical ? -sin : cos);
    if (Math.cos(a) < 0) a += Math.PI;
    c.rotate(a);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold " + Math.min(18, 8 * s) + "px Segoe UI";
    c.lineWidth = 4;
    c.strokeStyle = "#fffdf0";
    c.strokeText(text, 0, 0);
    c.fillStyle = "#595c50";
    c.fillText(text, 0, 0);
    c.restore();
  }
  objects.sort((a, b) => a[0] - b[0]).forEach((o) => o[1]());
  road(0, -96, true, "JALAN BESAR");
  road(-102, 0, false, "TYRWHITT RD");
  road(0, 101, true, "JALAN BESAR");
  road(109, 0, false, "KITCHENER RD");
  road(-114, 204, false, "MAUDE RD");
  for (let i = 1; i < route.length; i++)
    line(
      [...sites[route[i - 1]], 35],
      [...sites[route[i]], 35],
      "#b53c20",
      2.6,
      [5, 4],
    );
  document.querySelectorAll(".pin").forEach((el) => {
    let i = +el.dataset.id,
      [x, y] = P(...sites[i], 33);
    el.dataset.shop = shops[i][7];
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.hidden = false;
    el.style.display = visible(i) ? "flex" : "none";
  });
}
function mapEvents() {
  let c = document.querySelector("canvas"),
    last;
  c.onpointerdown = (e) => {
    c.setPointerCapture(e.pointerId);
    last = e;
  };
  c.onpointermove = (e) => {
    if (!last) return;
    dx += e.clientX - last.clientX;
    dy += e.clientY - last.clientY;
    last = e;
    draw();
  };
  c.onlostpointercapture = () => (last = null);
  c.onwheel = (e) => {
    e.preventDefault();
    scaleMap(e.deltaY > 0 ? 0.9 : 1.1);
  };
  draw();
}
function scaleMap(f) {
  zoom = Math.max(0.66, Math.min(2.5, zoom * f));
  draw();
}
function homeMap() {
  angle = 0.52;
  zoom = 1;
  dx = dy = 0;
  draw();
}
window.addEventListener("resize", draw);
