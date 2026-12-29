function createStage(host) {
  const T = THREE,
    { stores, lanes } = geography(),
    canvas = host.querySelector("canvas");
  const renderer = new T.WebGLRenderer({ canvas, antialias: true }),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(55, 1, 0.18, 1100);
  const clamp = T.MathUtils.clamp,
    still = matchMedia("(prefers-reduced-motion: reduce)");
  scene.background = new T.Color("#c8dedb");
  scene.fog = new T.FogExp2("#f1dfc4", 0.004);
  scene.add(new T.HemisphereLight(0xfff8ee, 0xe5c9a0, 1.55));
  const light = new T.DirectionalLight(0xffedcf, 2.32);
  light.castShadow = true;
  Object.assign(light.shadow.camera, {
    left: -68,
    right: 68,
    top: 68,
    bottom: -68,
    near: 0.5,
    far: 240,
  });
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.bias = -0.0003;
  light.shadow.normalBias = 0.042;
  scene.add(light, light.target);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  buildStreet(scene, stores, lanes);
  const world = (p, d, y) =>
    new T.Vector3(p.x + d * Math.sin(p.a), y, p.z + d * Math.cos(p.a));
  const buttons = stores.map((p) => {
    const i = p.i,
      el = document.createElement("button");
    el.className = "shopPin";
    el.setAttribute("aria-label", shops[i][0]);
    el.innerHTML = `<b>${state.stamps.includes(i) ? "✓" : i + 1}</b><span>${shops[i][0]}${sessions.some((a) => a[0] === i) ? "<small>Workshop</small>" : ""}</span>`;
    el.onclick = () => chooseStop(i);
    el.onmouseenter = () => highlight(i);
    el.onmouseleave = () => highlight(-1);
    $("#markers").append(el);
    return el;
  });
  const planes = stores.map((p) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(p.w, p.h),
      new T.MeshBasicMaterial({
        color: "#ffcf52",
        side: T.DoubleSide,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    m.position.copy(world(p, 0.64, p.h / 2));
    m.rotation.y = p.a;
    scene.add(m);
    return m;
  });
  let line;
  if (filter === 3 && route.length) {
    line = new T.Line(
      new T.BufferGeometry().setFromPoints(
        route.map((i) => world(stores[i], 0, 22)),
      ),
      new T.LineDashedMaterial({
        color: "#b53317",
        dashSize: 4,
        gapSize: 2,
        depthTest: false,
      }),
    );
    line.computeLineDistances();
    line.renderOrder = 5;
    scene.add(line);
  }
  let pose,
    raf = 0,
    lastShadow,
    active = -1,
    drag,
    disposed = false;
  const narrow = () => host.clientWidth < 600;
  function overview(i) {
    const p = stores[i];
    return {
      mode: 0,
      x: p.x,
      z: p.z,
      yaw: p.a - 0.44,
      pitch: 0.7,
      d: narrow() ? 36 : 29,
      y: 4,
    };
  }
  function walkPose(i) {
    const p = stores[i],
      r = p.road;
    const yaw = Math.atan2(r.x - p.x, r.z - p.z);
    const dist = clamp(12, r.dist - r.l.width * 0.33, r.dist + r.l.width * 0.4);
    return {
      mode: 1,
      x: p.x + Math.sin(yaw) * dist,
      z: p.z + Math.cos(yaw) * dist,
      y: 1.84,
      yaw,
      pitch: -Math.atan((p.h * 0.46 - 1.84) / dist),
      d: 0,
    };
  }
  function wholeRoute(ids = route) {
    const pts = ids.map((i) => stores[i]),
      box = new T.Box3().setFromPoints(pts.map((p) => world(p, 0, 0)));
    const center = box.getCenter(new T.Vector3()),
      size = box.getSize(new T.Vector3());
    return {
      mode: 0,
      x: center.x,
      z: center.z,
      yaw: 0,
      pitch: 1.36,
      d: Math.max(75, size.z * 1.5, (size.x * 1.65) / camera.aspect),
      y: 5,
    };
  }
  function point(p) {
    const r = p.d * Math.cos(p.pitch);
    return new T.Vector3(
      p.x + r * Math.sin(p.yaw),
      p.y + p.d * Math.sin(p.pitch),
      p.z + r * Math.cos(p.yaw),
    );
  }
  function draw() {
    if (disposed) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const top = camera.position.y > 65;
    if (line) line.visible = top;
    scene.fog.density = top ? 0.00066 : 0.004;
    const ids = queryStores(),
      taken = [];
    for (const p of stores) {
      const el = buttons[p.i],
        v = world(p, 0, pose.mode === 1 ? Math.min(8, p.h - 0.4) : p.h + 1);
      const distance = camera.position.distanceTo(v);
      v.project(camera);
      let x = ((v.x + 1) * w) / 2,
        y = ((1 - v.y) * h) / 2;
      el.hidden =
        (pose.mode === 1 && distance < 24) ||
        !ids.includes(p.i) ||
        v.z < 0 ||
        v.z > 1 ||
        x < 0 ||
        x > w ||
        y < 0 ||
        y > h ||
        (!top && distance > 135) ||
        (pose.mode === 1 && distance > 35);
      if (el.hidden) continue;
      const big = distance < 54 && w > 490 && x > 122 && x < w - 122;
      el.classList.toggle("compact", !big);
      x = clamp(x, big ? 120 : 24, w - (big ? 120 : 24));
      y = clamp(y, 99, h - 20);
      for (
        let t = 0;
        t < 6 &&
        taken.some(
          (a) =>
            Math.abs(a.x - x) < (big || a.big ? 150 : 44) &&
            Math.abs(a.y - y) < 52,
        );
        t++
      )
        y += 53;
      if (y > h - 16) {
        el.hidden = true;
        continue;
      }
      taken.push({ x, y, big });
      el.style.left = x + "px";
      el.style.top = y + "px";
    }
    renderer.render(scene, camera);
  }
  function shadow(p) {
    if (lastShadow && Math.hypot(p.x - lastShadow.x, p.z - lastShadow.z) < 27)
      return;
    lastShadow = { ...p };
    light.position.set(p.x - 55, 99, p.z + 47);
    light.target.position.set(p.x, 0, p.z);
    renderer.shadowMap.needsUpdate = true;
  }
  function render() {
    // Maintain clearance over high roofs during tight orbit gestures.
    if (pose.mode === 0) {
      const eye = point(pose);
      if (eye.y < 41) {
        let clear = 0;
        for (const [id, level, g] of plots) {
          let inside = false;
          for (let i = 0, j = g.length - 1; i < g.length; j = i++) {
            const [x, z] = g[i],
              [X, Z] = g[j];
            if (
              z > eye.z !== Z > eye.z &&
              eye.x < ((X - x) * (eye.z - z)) / (Z - z) + x
            )
              inside = !inside;
          }
          if (inside)
            clear = Math.max(
              clear,
              Math.min(36, 3.35 * (level || 2 + (id % 3)) + 0.9) + 3,
            );
        }
        pose.y = Math.max(4, clear - pose.d * Math.sin(pose.pitch));
      }
    }
    camera.position.copy(point(pose));
    camera.rotation.set(-pose.pitch, pose.yaw, 0, "YXZ");
    camera.updateMatrixWorld();
    shadow(pose);
    draw();
  }
  function cancel() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function labels() {
    const mode = pose.mode;
    host.dataset.mode = mode;
    host
      .querySelectorAll("#modes button")
      .forEach((el, i) => el.setAttribute("aria-pressed", i === mode));
    const keys =
      mode === 1 ? ["↺", "↑", "↓", "↶", "↷"] : ["↺", "+", "−", "↷", "↕"];
    const titles = [
      "Reset view",
      ...(mode === 1
        ? ["Forward", "Backward", "Turn left", "Turn right"]
        : mode === 2
          ? ["Rise", "Descend", "Rotate", "Tilt"]
          : ["Zoom in", "Zoom out", "Rotate", "Tilt"]),
    ];
    host.querySelectorAll("#tools button").forEach((el, i) => {
      el.textContent = keys[i];
      el.title = titles[i];
      el.setAttribute("aria-label", titles[i]);
    });
    $("#help").textContent =
      mode === 0
        ? filter === 3
          ? "Stop order only · Use directions for walking"
          : "Drag to orbit · Pinch or scroll to zoom"
        : mode === 1
          ? "Drag to look · Tap the street to move"
          : "Drag to look · Tap to fly · + / − altitude";
  }
  function travel(next, ms = 750) {
    cancel();
    const start = performance.now(),
      a = camera.position.clone(),
      b = point(next),
      q = camera.quaternion.clone(),
      end = new T.Quaternion().setFromEuler(
        new T.Euler(-next.pitch, next.yaw, 0, "YXZ"),
      );
    const span = a.distanceTo(b),
      lift = span > 38 ? Math.min(118, span * 0.4 + 24) : span > 12 ? 13 : 0;
    pose = next;
    labels();
    function tick(now) {
      let u = still.matches ? 1 : clamp((now - start) / ms, 0, 1),
        t = u * u * (3 - 2 * u);
      const slide = span > 38 ? clamp((t - 0.21) / 0.58, 0, 1) : t;
      camera.position.lerpVectors(a, b, slide);
      camera.position.y += lift * Math.sin(Math.PI * t);
      camera.quaternion.slerpQuaternions(q, end, t);
      camera.updateMatrixWorld();
      if (u < 1) {
        draw();
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        render();
      }
    }
    tick(start);
  }
  function visit(i) {
    highlight(-1);
    travel(walkPose(i), 1100);
  }
  function mode(m) {
    if (!touring) leaveStop();
    if (m === pose.mode) return;
    const { x, z, yaw } = pose;
    if (m === 0) travel({ ...overview(selected), x, z, yaw });
    if (m === 1) {
      const r = nearestLane(lanes, x, z);
      if (Math.hypot(x - stores[selected].x, z - stores[selected].z) < 15)
        travel(walkPose(selected));
      else travel({ ...walkPose(selected), x: r.x, z: r.z, yaw });
    }
    if (m === 2) travel({ mode: 2, x, z, y: 49, d: 0, yaw, pitch: 0.85 });
  }
  function move(x, z) {
    if (pose.mode === 1) {
      const r = nearestLane(lanes, x, z);
      if (r.dist > r.l.width * 0.44) {
        x = r.x;
        z = r.z;
      }
      if (Math.hypot(x - pose.x, z - pose.z) > 7) return;
    }
    pose.x = clamp(x, -190, 205);
    pose.z = clamp(z, -253, 290);
  }
  function delta(dx, dz) {
    const a = pose.yaw;
    move(
      pose.x + dx * Math.cos(a) + dz * Math.sin(a),
      pose.z - dx * Math.sin(a) + dz * Math.cos(a),
    );
  }
  function zoom(k) {
    if (pose.mode === 0) pose.d = clamp(pose.d * (1 + k * 0.17), 25, 780);
    if (pose.mode === 1) delta(0, k * 1.35);
    if (pose.mode === 2) pose.y = clamp(pose.y - k * 7, 42, 190);
  }
  function control(i) {
    cancel();
    if (!i) {
      leaveStop();
      return travel(
        filter === 3 && route.length ? wholeRoute() : overview(selected),
      );
    }
    if (i < 3) zoom(i === 1 ? -1 : 1);
    else if (i === 3 || pose.mode === 1) pose.yaw += i === 3 ? 0.42 : -0.42;
    else pose.pitch = pose.pitch > 1 ? 0.59 : pose.pitch + 0.2;
    render();
  }
  function highlight(i) {
    if (active === i) return;
    active = i;
    buttons.forEach((e, j) => {
      e.classList.toggle("hot", i === j);
      planes[j].material.opacity = i === j ? 0.18 : 0;
    });
    host.parentElement
      .querySelectorAll("[data-stop]")
      .forEach((e) => e.classList.toggle("lit", +e.dataset.stop === i));
    draw();
  }
  const ray = new T.Raycaster(),
    floor = new T.Plane(new T.Vector3(0, 1, 0), 0);
  function hit(e) {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      {
        x: (2 * (e.clientX - b.left)) / b.width - 1,
        y: 1 - (2 * (e.clientY - b.top)) / b.height,
      },
      camera,
    );
    const hits = ray.intersectObjects(planes);
    return hits.length && hits[0].distance < 85
      ? planes.indexOf(hits[0].object)
      : -1;
  }
  const pointers = new Map();
  let pinch;
  canvas.onpointerdown = (e) => {
    cancel();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    drag = false;
    pinch = 0;
  };
  canvas.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) {
      const id = hit(e);
      highlight(id);
      canvas.style.cursor = id >= 0 ? "pointer" : "grab";
      return;
    }
    const dx = e.clientX - prev.clientX,
      dy = e.clientY - prev.clientY;
    if (!drag && Math.hypot(dx, dy) < 3) return;
    pointers.set(e.pointerId, e);
    drag = true;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()],
        len = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch) {
        if (pose.mode === 0)
          pose.d = clamp((pose.d * pinch) / Math.max(len, 1), 23, 780);
        else if (pose.mode === 2) pose.y = clamp(pose.y + pinch - len, 42, 190);
      }
      pinch = len;
      delta(-dx * 0.06, -dy * 0.06);
    } else if (e.shiftKey || e.buttons === 2) delta(-dx * 0.075, -dy * 0.075);
    else {
      pose.yaw -= dx * 0.006;
      pose.pitch = clamp(
        pose.pitch + dy * 0.005,
        pose.mode === 0 ? 0.57 : -0.9,
        1.45,
      );
    }
    render();
  };
  canvas.onpointerleave = () => highlight(-1);
  canvas.onpointercancel = (e) => pointers.delete(e.pointerId);
  canvas.oncontextmenu = (e) => e.preventDefault();
  canvas.onpointerup = (e) => {
    pointers.delete(e.pointerId);
    if (drag || e.button !== 0) return;
    const i = hit(e);
    if (i >= 0 && queryStores().includes(i)) return chooseStop(i);
    let pt = ray.ray.intersectPlane(floor, new T.Vector3());
    if (!pt) return;
    const dx = pt.x - pose.x,
      dz = pt.z - pose.z,
      k = Math.min(1, (pose.mode === 1 ? 6 : 60) / Math.hypot(dx, dz));
    move(pose.x + dx * k, pose.z + dz * k);
    travel({ ...pose }, 390);
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    cancel();
    zoom(Math.sign(e.deltaY));
    render();
  };
  canvas.onkeydown = (e) => {
    const d = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      a: [-1, 0],
      d: [1, 0],
      w: [0, -1],
      s: [0, 1],
    }[e.key];
    if (!d && !["+", "=", "-"].includes(e.key)) return;
    e.preventDefault();
    cancel();
    if (!d) zoom(e.key === "-" ? 1 : -1);
    else if (e.shiftKey) {
      pose.yaw -= d[0] * 0.14;
      pose.pitch = clamp(
        pose.pitch + d[1] * 0.1,
        pose.mode === 0 ? 0.57 : -0.9,
        1.45,
      );
    } else {
      const step = pose.mode === 1 ? 0.78 : 3;
      delta(d[0] * step, d[1] * step);
    }
    render();
  };
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.4));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = narrow() ? 72 : 60;
    camera.updateProjectionMatrix();
    if (!pose)
      pose =
        keepCamera ||
        (filter === 3 && route.length ? wholeRoute() : overview(selected));
    labels();
    if (!raf) render();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  canvas.onwebglcontextlost = () => {
    if (!disposed) viewMap(true);
  };
  return {
    fit() {
      const ids = queryStores();
      if (ids.length) {
        leaveStop();
        travel(ids.length === 1 ? overview(ids[0]) : wholeRoute(ids));
      }
    },
    visit,
    mode,
    control,
    highlight,
    cancel,
    draw,
    dispose() {
      disposed = true;
      cancel();
      observer.disconnect();
      keepCamera = { ...pose };
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
        if (o.isInstancedMesh) o.dispose();
      });
      light.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
