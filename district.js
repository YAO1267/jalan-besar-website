// Coordinates in metres, +X along Tyrwhitt towards the northeast, +Z northwest.
function buildStreet(scene, stores, lanes) {
  const T = THREE,
    groups = new Map(),
    tmp = new T.Object3D(),
    cube = new T.BoxGeometry(),
    leaf = new T.SphereGeometry(1, 10, 8),
    post = new T.CylinderGeometry(0.5, 0.5, 1, 12);
  let seed = 150;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function surface(w, h, paint, repeat = 1) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    paint(el.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    return tex;
  }
  function weather(amount, lines) {
    return surface(512, 512, (c, w, h) => {
      c.fillStyle = "#fcfaf5";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 43000; i++) {
        c.fillStyle = "rgba(66,48,37," + rand() * amount + ")";
        c.fillRect(rand() * 512, rand() * 512, 1 + rand() * 3, 1 + rand() * 3);
      }
      if (lines)
        for (let i = 0; i < 180; i++) {
          c.fillStyle = "#6f46290a";
          c.fillRect(rand() * 512, 0, rand() * 8, rand() * 150);
        }
    });
  }
  const plaster = weather(0.058, true),
    asphalt = weather(0.19);
  asphalt.repeat.set(2, 1);
  const roof = surface(
    512,
    512,
    (c) => {
      for (let x = 0; x < 512; x += 16)
        for (let y = 0; y < 512; y += 32) {
          let grad = c.createLinearGradient(x, 0, x + 16, 0);
          grad.addColorStop(0, "#754632");
          grad.addColorStop(0.45, "#f6b183");
          grad.addColorStop(1, "#ab5639");
          c.fillStyle = grad;
          c.fillRect(x, y, 16, 32);
          c.fillStyle = "rgba(77,27,11," + rand() * 0.3 + ")";
          c.fillRect(x, y, 16, 32);
          c.fillStyle = "#773b27";
          c.fillRect(x, y, 16, 2);
        }
    },
    2,
  );
  const tiles = surface(
    512,
    512,
    (c) => {
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++) {
          c.fillStyle = (i + j) % 2 ? "#d6c8aa" : "#eee0c2";
          c.fillRect(i * 32, j * 32, 31, 31);
          c.save();
          c.translate(i * 32 + 16, j * 32 + 16);
          c.rotate(Math.PI / 4);
          c.fillStyle = "#49716a";
          c.fillRect(-7, -7, 14, 14);
          c.restore();
        }
    },
    2,
  );
  let transform = new T.Matrix4();
  let ox = 0,
    oz = 0,
    s = 1;
  function part(geo, x, y, z, w, h, d, color, tex, rx = 0, ry = 0, rz = 0) {
    const key = geo.id + ":" + (tex?.uuid || "plain");
    if (!groups.has(key)) groups.set(key, { geo, tex, parts: [] });
    tmp.position.set(ox + s * x, y, oz + s * z);
    tmp.rotation.set(rx, ry + (s < 0 ? Math.PI : 0), rz, "YXZ");
    tmp.scale.set(w, h, d);
    tmp.updateMatrix();
    groups
      .get(key)
      .parts.push([
        tmp.matrix.clone().premultiply(transform),
        new T.Color(color),
      ]);
  }
  const box = (...a) => part(cube, ...a),
    rod = (x, y, z, r, h, col) => part(post, x, y, z, r, h, r, col);
  const ivory = "#fff1cb",
    chalk = "#fff6dc",
    dark = "#152e2b",
    jade = "#2f6559",
    rust = "#a93821",
    brass = "#ca9348",
    glass = "#223937",
    black = "#25302e";
  function sign(x, y, z, w, h, words, fg, bg, font = "bold", rotation = 0) {
    const tex = surface(
      1024,
      Math.max(64, Math.round((1024 * h) / w)),
      (c, W, H) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, W, H);
        c.font = font + " " + H * 0.71 + 'px "Microsoft YaHei",Arial';
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = fg;
        c.fillText(words, W / 2, H * 0.53, W * 0.94);
      },
    );
    const face = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex }),
    );
    face.position.set(ox + s * x, y, oz + s * z);
    face.rotation.y = rotation + (s < 0 ? Math.PI : 0);
    face.applyMatrix4(transform);
    scene.add(face);
  }
  function windowBay(x, y, z, w, h, col, style) {
    box(x, y, z, w + 0.27, h + 0.22, 0.15, ivory, plaster);
    box(x, y, z + 0.09, w, h, 0.12, glass);
    box(x, y - h / 2 - 0.11, z + 0.1, w + 0.42, 0.16, 0.42, col);
    for (let k of [-1, 1]) {
      box(x + k * w * 0.47, y, z + 0.18, 0.07, h, 0.08, col);
      box(x + k * w * 0.24, y, z + 0.16, 0.036, h, 0.05, "#a8b6a1");
      if (style === 0 || style === 2) {
        let theta = style === 2 ? k * 1.12 : 0,
          xx = x + k * (style === 2 ? w * 0.61 : w * 0.255),
          zz = z + (style === 2 ? 0.51 : 0.2);
        box(xx, y, zz, w * 0.46, h, 0.09, col, null, 0, theta);
        for (let q = 0; q < 12; q++)
          box(
            xx,
            y - h * 0.43 + q * h * 0.078,
            zz + 0.047,
            w * 0.42,
            0.063,
            0.07,
            "#164c40",
            null,
            0,
            theta,
          );
      }
    }
    box(x, y, z + 0.19, 0.065, h, 0.09, col);
    box(x, y + h * 0.22, z + 0.16, w, 0.05, 0.06, col);
  }
  function ac(x, y, z) {
    box(x, y, z, 1.12, 0.78, 0.57, "#ccc9b6", plaster);
    box(x - 0.16, y, z + 0.29, 0.63, 0.64, 0.04, "#3b4643");
    for (let j = -4; j <= 4; j++)
      box(x - 0.16, y + j * 0.07, z + 0.32, 0.66, 0.025, 0.03, "#aea998");
  }
  function arcade(w, n, col) {
    box(0, 0.15, -0.6, w, 0.23, 2.1, "#ffffff", tiles);
    for (let i = 0; i <= n; i++) {
      const x = (w - 0.4) * (i / n - 0.5);
      box(x, 2, -0.14, 0.38, 4, 0.5, col, plaster);
      box(x, 0.56, -0.14, 0.49, 0.78, 0.59, "#817e69");
      box(x, 3.7, -0.14, 0.61, 0.33, 0.69, ivory);
    }
    box(0, 4, -0.44, w, 0.35, 1.18, col, plaster);
  }
  function shop(x, z, w, d, col, trim, levels, style, reverse = false) {
    ox = x;
    oz = z;
    s = reverse ? -1 : 1;
    const h = 4 + levels * 3.2,
      n = Math.round(w / 3.2);
    box(0, h / 2, -d / 2 - 0.8, w, h, d - 1.6, col, plaster);
    box(0, h / 2 + 2, -0.82, w, h - 4, 1.65, col, plaster);
    arcade(w, n, col);
    box(0, 1.85, -1.55, w - 0.54, 3.15, 0.14, glass);
    for (let i = 0; i <= n * 3; i++)
      box((w - 0.6) * (i / (n * 3) - 0.5), 1.81, -1.42, 0.07, 3.15, 0.08, trim);
    box(0, 3.24, -1.34, w - 0.48, 0.66, 0.24, trim);
    for (let i = 0; i < n; i++) {
      let xx = w * ((i + 0.5) / n - 0.5);
      for (let j = 0; j < levels; j++)
        windowBay(
          xx,
          5.64 + j * 3.2,
          0.02,
          Math.min((w / n) * 0.64, 2.35),
          1.94,
          trim,
          (style + j) % 3,
        );
      if (style !== 1)
        for (let a = -3; a <= 3; a++)
          box(
            xx + (a * w) / n / 7,
            3.38,
            0.47,
            w / n / 7 + 0.01,
            0.12,
            1.21,
            a % 2 ? ivory : trim,
            null,
            0.34,
          );
      if (style === 0) {
        rod(xx, 3.1, 0.2, 0.44, 0.57, rust);
        rod(xx, 2.78, 0.2, 0.14, 0.13, brass);
      }
    }
    for (let j = 0; j < levels; j++)
      box(0, 4.28 + j * 3.2, 0.11, w, 0.1, 0.26, trim);
    box(0, h, -0.01, w, 0.33, 0.51, ivory);
    if (style !== 1) {
      for (let side of [-1, 1])
        box(
          0,
          h + 1,
          -d / 2 + (side * d) / 4,
          w + 0.03,
          0.23,
          d * 0.53,
          "#f3c6ac",
          roof,
          side * Math.atan(4 / d),
        );
      box(0, h + 2, -d / 2, w, 0.28, 0.35, "#ac5a37");
      for (let k of [-1, 1])
        box(k * (w / 2 - 0.1), h + 0.46, -d / 2, 0.23, 1, d, col, plaster);
    } else {
      box(0, h + 0.4, -0.22, w, 0.79, 0.37, col, plaster);
      box(0, h + 0.85, -0.22, w, 0.14, 0.52, trim);
      for (let k = 0; k < 3; k++) ac(k * 1.4 - 1, h + 0.5, -3);
    }
    ox = oz = 0;
    s = 1;
  }
  // No. 150: deep ground-floor recess, folding metal gates, casements and return wall.
  function hardware() {
    const sand = "#ffeac0",
      rail = "#3e4f41";
    const frontage = 7.78;
    box(0, 4.64, -13.05, frontage, 9.28, 21.9, sand, plaster);
    box(0, 6.89, -1.07, frontage, 5, 2.14, sand, plaster);
    box(6, 4.1, -19.8, 12.3, 8.2, 13.6, "#f3dfb8", plaster);
    box(0, 9.3, -12, 7.94, 0.28, 24.3, "#bbb99e", plaster);
    box(0, 10.35, -12, 7.65, 2, 23, ivory, plaster);
    for (let i = -7; i <= 7; i++)
      box(i * 0.48, 10.38, -0.4, 0.33, 1.81, 0.12, glass);
    box(0, 11.4, -12, 8.15, 0.21, 24.2, rail);
    box(0, 0.14, -1, 7.8, 0.28, 2.2, "#ffffff", tiles);
    for (let k of [-1, 1]) {
      box(k * 3.54, 2.3, -0.38, 0.7, 4.6, 0.76, sand, plaster);
      box(k * 3.54, 0.38, -0.38, 0.75, 0.65, 0.83, "#b3a58c");
      windowBay(k * 1.52, 7.35, 0, 2, 1.69, jade, 2);
      for (let j = 0; j < 3; j++)
        box(k * 1.52, 8.62 + j * 0.13, 0.16, 2.38, 0.058, 0.39, rail);
      box(k * 2.34, 4.68, 0.24, 0.16, 0.34, 0.24, black);
    }
    box(0, 6.27, 0.17, 6.73, 0.2, 0.53, rail);
    box(0, 9.26, 0.34, 7.03, 0.17, 1, rail);
    sign(0, 5.68, 0.023, 4.6, 0.85, "再 成 發 五 金", "#24251d", sand);
    sign(
      0,
      5.05,
      0.024,
      4.64,
      0.53,
      "CHYE SENG HUAT HARDWARE",
      "#151f18",
      sand,
    );
    box(0, 2, -2.04, 7.3, 3.8, 0.16, "#152725");
    for (let j = -4; j <= 4; j++) {
      box(j * 0.75, 1.68, -1.89, 0.069, 2.85, 0.13, "#dacaa6");
      for (let y = 0.7; y < 3; y += 0.77)
        for (let r of [-1, 1])
          box(
            j * 0.75,
            y,
            -1.8,
            0.025,
            0.8,
            0.045,
            "#dacaa6",
            null,
            0,
            0,
            r * 0.48,
          );
    }
    for (let j = 0; j < 2; j++)
      box(0, 3.17 + j * 0.96, -1.83, 7, 0.15, 0.28, ivory);
    for (let i = -19; i <= 19; i++)
      box(i * 0.17, 3.65, -1.91, 0.041, 0.87, 0.14, brass);
    sign(0, 3.63, -1.63, 3.42, 0.85, "再 成 發 五 金", "#efc970", "#352317");
    // industrial side, visible from alley
    box(-3.87, 2, -1.12, 0.12, 4.5, 2.18, sand, plaster);
    for (let j = 0; j < 5; j++) {
      const z = -4.1 - j * 4.16;
      box(-3.93, 6.66, z, 0.14, 1.8, 1.32, glass);
      for (let k of [-1, 1])
        box(-4.22, 6.66, z + k * 0.77, 0.64, 1.83, 0.12, jade);
      box(-4.12, 7.67, z, 0.61, 0.12, 1.64, rail);
      box(-3.94, 1.73, z, 0.13, 3.31, 3.44, j % 2 ? rail : "#c6b699", plaster);
      for (let i = 0; i < 5; i++)
        box(-3.99, 1.8, z - 1.4 + i * 0.7, 0.08, 3.31, 0.06, black);
      box(-3.96, 4, z, 0.12, 8.4, 0.13, "#91795a");
    }
    for (let i = 0; i < 5; i++)
      sign(
        -3.98,
        8.4 - i * 0.73,
        -1.05,
        0.82,
        0.78,
        "再成發五金"[i],
        black,
        sand,
        "bold",
        -Math.PI / 2,
      );
    for (let j = 0; j < 6; j++) {
      let z = -9 - j * 1.32;
      box(-4.18, 4.36, z, 0.6, 0.97, 1.18, "#dbd7c9", plaster);
      box(-4.49, 4.37, z, 0.05, 0.71, 0.77, "#515752");
      for (let a = -4; a <= 4; a++)
        box(-4.52, 4.36 + a * 0.08, z, 0.04, 0.033, 0.81, "#d0cec4");
    }
    // courtyard
    box(8, 0.09, -6.4, 8, 0.16, 13, "#c9b79b", plaster);
    for (let i = 0; i < 21; i++)
      box(
        4.1 + i * 0.29,
        1.5,
        -0.2,
        0.26,
        3,
        0.22,
        i % 2 ? "#d5a243" : "#b77628",
      );
    for (let i = 0; i < 22; i++)
      box(4.1 + i * 0.29, 3.14, -0.23, 0.3, 0.14, 0.47, black);
    for (let i = 0; i < 3; i++) {
      let z = -3 - i * 3.4;
      rod(8, 0.54, z, 0.12, 0.94, black);
      rod(8, 1.02, z, 1.34, 0.1, "#a76d39");
      for (let k of [-1, 1]) {
        rod(8 + k, 0.42, z, 0.12, 0.58, black);
        rod(8 + k, 0.72, z, 0.55, 0.1, "#815434");
      }
    }
  }

  const spray = surface(256, 256, (c) => {
    for (let i = 0; i < 340; i++) {
      const a = rand() * Math.PI * 2,
        r = Math.sqrt(rand()) * 114;
      c.fillStyle = ["#aab579", "#e5df9f", "#8a9b71", "#bccb99"][i % 4];
      c.beginPath();
      c.ellipse(
        128 + Math.sin(a) * r,
        128 + Math.cos(a) * r,
        5 + rand() * 6,
        3 + rand() * 4,
        a,
        0,
        7,
      );
      c.fill();
    }
  });
  const tuft = new T.PlaneGeometry(1, 1);
  function tree(x, z, h) {
    rod(x, h * 0.42, z, 0.35, h * 0.84, "#6a523f");
    for (let j = 0; j < 4; j++) {
      let a = j * 2.4,
        xx = Math.cos(a),
        zz = Math.sin(a);
      box(
        x + xx * 0.46,
        h * 0.76,
        z + zz * 0.46,
        0.14,
        2.1,
        0.14,
        "#65543a",
        null,
        0,
        -a,
        -0.58,
      );
      for (let k = 0; k < 5; k++) {
        let t = rand() * 1.6;
        const X = x + xx * t + rand() - 0.5,
          Y = h * 0.9 + rand() * 1.74,
          Z = z + zz * t + rand() - 0.5;
        part(leaf, X, Y, Z, 0.64, 0.54, 0.64, "#405e31");
        for (let p = 0; p < 2; p++)
          part(
            tuft,
            X + rand() - 0.5,
            Y + 0.4 * rand(),
            Z + rand() - 0.5,
            2.45,
            2.17,
            1,
            ["#487438", "#789744", "#6b9548"][k % 3],
            spray,
            -rand() * 1.55,
            rand() * 6,
          );
      }
    }
  }

  const align = (x, z, a = 0) => {
    transform.makeRotationY(a);
    transform.setPosition(x, 0, z);
  };
  const elevation = (id, levels) =>
    Math.min(36, 3.35 * (levels || 2 + (id % 3)) + 0.9);
  const palettes = [
    "#e2bc9d",
    "#ebd2ac",
    "#a9bdb2",
    "#e5d8bd",
    "#dbad95",
    "#ece1c7",
    "#c2cdc6",
  ];
  const trim = [jade, "#773f2a", "#3f5a62", "#395047"];
  const used = new Set(stores.map((p) => p.id));
  box(0, -0.21, 0, 1700, 0.36, 1700, "#b3b199", plaster);
  for (const { x, z, length, angle, width } of lanes) {
    align(x, z, angle);
    box(0, -0.04, 0, length + 1, 0.1, width + 3.8, "#d6cbb8", plaster);
    box(0, 0.008, 0, length + 0.36, 0.045, width, "#5d6261", asphalt);
    for (const side of [-1, 1]) {
      box(0, 0.036, side * (width / 2 - 0.29), length, 0.008, 0.11, "#ffc442");
      box(0, 0.036, side * (width / 2 - 0.52), length, 0.008, 0.11, "#ffc442");
      box(0, 0.056, side * (width / 2 + 0.05), length, 0.1, 0.16, "#aea89c");
    }
    for (let i = 1; i < length; i += 5)
      box(i - length / 2, 0.04, 0, 1.75, 0.01, 0.13, "#f9eeda");
  }
  const rooftops = [],
    colors = [];
  for (const [id, levels, g] of plots) {
    if (used.has(id)) continue;
    const h = elevation(id, levels),
      col = palettes[id % palettes.length],
      paint = trim[id % 4];
    const roofColor = new T.Color(
      h > 13 ? "#afaFA3" : ["#b86643", "#cf8055", "#a55339"][id % 3],
    );
    const outline = g.map(([x, z]) => new T.Vector2(x, z));
    for (const tri of T.ShapeUtils.triangulateShape(outline, []))
      for (const j of tri) {
        rooftops.push(g[j][0], h, g[j][1]);
        colors.push(...roofColor.toArray());
      }
    for (let j = 0; j < g.length; j++) {
      const [x1, z1] = g[j],
        [x2, z2] = g[(j + 1) % g.length],
        x = (x1 + x2) / 2,
        z = (z1 + z2) / 2,
        w = Math.hypot(x2 - x1, z2 - z1);
      if (w < 0.05) continue;
      let angle = Math.atan2(z1 - z2, x2 - x1);
      const near = nearestLane(lanes, x, z);
      if ((near.x - x) * Math.sin(angle) + (near.z - z) * Math.cos(angle) < 0)
        angle += Math.PI;
      align(x, z, angle);
      box(0, h / 2, -0.09, w + 0.08, h, 0.19, col, plaster);
      if (w < 3 || near.dist > 18) continue;
      box(0, h - 0.2, 0.04, w, 0.32, 0.38, ivory);
      const detailed = stores.some((p) => Math.hypot(x - p.x, z - p.z) < 47);
      const count = Math.min(14, Math.max(1, Math.round(w / 3.35)));
      const step = w / count;
      box(0, 1.77, 0.04, w - 0.16, 3.2, 0.12, glass);
      box(0, 3.35, 0.17, w, 0.51, 0.4, paint);
      for (let k = 0; k < count; k++) {
        let u = -w / 2 + (k + 0.5) * step;
        box(u - step / 2 + 0.16, 1.7, 0.18, 0.3, 3.4, 0.57, col);
        if (detailed) {
          box(u, 1.65, 0.14, 0.08, 2.8, 0.09, ivory);
          if (id % 3 !== 1)
            for (let m = -2; m <= 2; m++)
              box(
                u + (m * step) / 5,
                3.14,
                0.78,
                step / 5,
                0.1,
                1.28,
                m % 2 ? ivory : paint,
                null,
                0.31,
              );
        }
        for (let l = 5.15; l < h - 0.7; l += 3.34) {
          if (detailed && l < 10)
            windowBay(
              u,
              l,
              0.1,
              Math.min(step * 0.65, 2.14),
              1.72,
              paint,
              id % 3,
            );
          else box(u, l, 0.035, step * 0.65, 1.64, 0.14, paint);
        }
      }
      if (detailed && h < 13) {
        box(0, h + 0.22, -0.91, w, 0.16, 2.8, "#f4ceb5", roof, 0.29);
        if (w > 8) ac(w * 0.32, 4.22, 0.4);
      }
    }
  }
  const tops = new T.BufferGeometry();
  tops.setAttribute("position", new T.Float32BufferAttribute(rooftops, 3));
  tops.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  tops.computeVertexNormals();
  const roofs = new T.Mesh(
    tops,
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
  );
  roofs.castShadow = roofs.receiveShadow = true;
  scene.add(roofs);
  for (const p of stores) {
    const { x, z, a, w, kind } = p;
    align(x, z, a);
    box(0, 0.058, 0.85, w, 0.14, 2.3, "#eee5ce", plaster);
    if (kind === "coffee") {
      hardware();
      for (const k of [-1, 1])
        rod(k * 3.84, 4.66, 0.069, 0.09, 9.13, "#b69876");
    } else if (kind === "fashion") {
      // Allenby House follows the curved northern frontage.
      const g = plots.find((r) => r[0] === p.id)[2];
      for (let i = 0; i < g.length; i++) {
        const [u, v] = g[i],
          [r, t] = g[(i + 1) % g.length],
          width = Math.hypot(u - r, v - t);
        align((u + r) / 2, (v + t) / 2, Math.atan2(v - t, r - u) + Math.PI);
        box(0, 7.8, -0.11, width + 0.12, 15.6, 0.28, "#f8e8c9", plaster);
        for (let j = 0; j < 4; j++) {
          box(0, 2.1 + j * 3.8, 0.07, width, 2.2, 0.13, j ? "#40635e" : glass);
          for (let m = 0; m < width; m += 1.44)
            box(m - width / 2, 2.1 + j * 3.8, 0.18, 0.13, 2.4, 0.17, ivory);
          box(0, 3.4 + j * 3.8, 0.23, width + 0.15, 0.25, 0.77, ivory);
        }
        box(0, 15.66, 0.07, width, 0.19, 0.48, jade);
      }
      const lid = new T.Shape(g.map(([u, v]) => new T.Vector2(u, -v)));
      const top = new T.Mesh(
        new T.ShapeGeometry(lid),
        new T.MeshStandardMaterial({ color: "#d5c4ac", side: T.DoubleSide }),
      );
      top.rotation.x = -Math.PI / 2;
      top.position.y = 15.55;
      scene.add(top);
      align(x, z, a);
      sign(
        0,
        4.12,
        0.48,
        10.2,
        1.15,
        "THE FASHION PULPIT   /   04",
        "#fff8de",
        "#843951",
      );
      sign(0, 14, 0.42, 7, 0.94, "ALLENBY HOUSE", dark, ivory);
      for (let k of [-1, 1]) box(k * 4, 2, 0.4, 0.36, 4, 0.51, ivory);
    } else if (kind === "music") {
      shop(0, 0, w, 20, "#efca9a", "#244c54", 1, 2);
      sign(
        0,
        4.12,
        0.39,
        w - 0.12,
        0.84,
        "THE CASSETTE CLUB",
        "#ffda82",
        "#1f393f",
      );
      sign(0, 2.26, -1.25, 2.2, 1.18, "◉   ▬   ◉", "#29251e", "#f89643");
      for (let i = -3; i <= 3; i++)
        box(
          i * 0.36,
          7.69,
          0.29,
          0.18,
          0.62 + Math.cos(i * 2) * 0.46,
          0.12,
          rust,
        );
    } else if (kind === "food") {
      shop(0, 0, w, 25, "#f4e6c8", "#246653", 2, 0);
      sign(0, 4.18, 0.52, w, 0.99, "MING CHUNG", "#b52618", "#fff5d7");
      for (let k of [-1, 1]) {
        rod(k * 1.75, 2.51, 0.83, 0.54, 0.77, rust);
        rod(k * 1.75, 2.08, 0.83, 0.13, 0.18, brass);
        rod(k * 1.21, 0.63, 0.9, 0.1, 1, black);
        rod(k * 1.21, 1.1, 0.9, 0.98, 0.08, ivory);
      }
    } else {
      shop(0, 0, w, 18, "#c4cabf", "#3f5152", 2, 1);
      sign(0, 4.16, 0.46, w, 1.14, "SING HUAT HARDWARE", "#fff5d7", "#aa3224");
      for (let k = 0; k < 12; k++)
        box(
          k * 0.51 - 2.8,
          3.27,
          0.78,
          0.51,
          0.16,
          1.58,
          "#486760",
          null,
          0.21,
        );
      for (let k = 0; k < 9; k++)
        rod(
          -2.16 + k * 0.2,
          1.2,
          -0.22,
          0.17,
          1.8 + rand(),
          k % 2 ? "#948879" : "#bc8154",
        );
    }
    sign(-w * 0.53, 2.15, 1.52, 1.97, 0.43, p.street, "#fff8e0", "#17554b");
    rod(-w * 0.53, 1.1, 1.49, 0.062, 2.1, black);
    for (const k of [-1, 1]) {
      let u = k * (w / 2 - 0.57);
      rod(u, 0.4, 1.08, 0.56, 0.65, "#b15e36");
      for (let j = 0; j < 14; j++)
        part(
          leaf,
          u + 0.21 * Math.sin(j),
          1.17,
          1.08 + 0.21 * Math.cos(j),
          0.1,
          0.61,
          0.075,
          j % 2 ? jade : "#749844",
          null,
          0,
          j,
          0.71,
        );
    }
  }
  align(0, 0);
  for (const p of stores) {
    align(p.x, p.z, p.a);
    tree(-p.w / 2 - 2.8, 1.4, 5);
    tree(p.w / 2 + 2.8, 1.4, 5.6);
  }
  for (const l of lanes) {
    if (
      l.length < 10 ||
      !stores.some((p) => Math.hypot(p.x - l.x, p.z - l.z) < 75)
    )
      continue;
    align(l.x, l.z, l.angle);
    for (let i = 5; i < l.length; i += 16) {
      const side = rand() > 0.5 ? 1 : -1,
        x = i - l.length / 2,
        z = side * (l.width / 2 + 0.96);
      const point = new T.Vector3(x, 0, z).applyMatrix4(transform);
      if (stores.some((p) => Math.hypot(p.x - point.x, p.z - point.z) < 9))
        continue;
      tree(x, z, 4.8 + rand() * 2);
      rod(x + 2.4, 3.3, z, 0.12, 6.6, black);
      box(x + 2.4, 6.51, z - side, 0.11, 0.14, 2, black);
      box(x + 2.4, 6.42, z - side * 2, 0.52, 0.14, 0.85, black);
    }
  }
  align(0, 0);

  const buildings = [];
  for (const { geo, tex, parts } of groups.values()) {
    const mat = new T.MeshStandardMaterial({
      map: tex || null,
      roughness: 0.91,
      alphaTest: tex === spray ? 0.47 : 0,
      side: tex === spray ? T.DoubleSide : T.FrontSide,
    });
    const mesh = new T.InstancedMesh(geo, mat, parts.length);
    parts.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    buildings.push(mesh);
  }
  return buildings;
}
