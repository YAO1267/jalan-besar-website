const samples = [
  {
    title: "Five-foot way",
    id: 1,
    story: "A salvaged denim pocket folds out like a shophouse awning.",
    name: "Mei",
  },
  {
    title: "Side A, Jalan Besar",
    id: 2,
    story:
      "A cassette sleeve turns the rhythm of workshop shutters into a sound wave.",
    name: "Kai",
  },
  {
    title: "Open end",
    id: 4,
    story: "Repeating spanner outlines form a floral print on a reusable tote.",
    name: "Ari",
  },
];
function entries() {
  return state.entry ? [...samples, state.entry] : samples;
}
function showdown() {
  const tabs = ["Enter", "Gallery & voting", "Results"]
    .map((v, i) =>
      btn(v, "phase=" + i + ";go(3)", "chip " + (phase === i ? "chosen" : "")),
    )
    .join("");
  let html =
    '<h1>Heritage Showdown</h1><p>Quarterly design competition. Reimagine a local trade with a neighbourhood maker.</p><div class="chips">' +
    tabs +
    "</div>";
  if (!phase)
    return (
      html +
      `<div class="grid"><article class="card">${art(4)}<div class="eyebrow">January · Explore</div><h3>Choose a maker</h3><p>Find a shop and show your entry pass to the maker.</p>${btn(state.joined ? "Show entry pass" : "Register for free", "join()")}</article><article class="card">${art(1)}<div class="eyebrow">By 20 February · Create</div><h3>Make something together</h3><p>Combine a local craft with your own idea. Arrange a shop display with the maker.</p>${state.entry ? btn("View my creation", "entryDetail(3)") : btn("Submit a creation", "formEntry()")}</article><article class="card">${art(2)}<div class="eyebrow">1 – 25 March · Vote</div><h3>Pick your favourites</h3><p>Three votes per visitor. Winners receive shop vouchers on 31 March.</p>${btn("Browse creations", "phase=1;go(3)")}</article></div>`
    );
  if (phase === 2)
    return (
      html +
      '<div class="grid"><article class="card">' +
      exhibit(2) +
      '<div class="eyebrow">Sample winner · People’s choice</div><h2>' +
      samples[1].title +
      "</h2><p>Kai × The Cassette Club</p>" +
      btn("Read the story", "entryDetail(1)") +
      "</article><article><h2>31 March 2027</h2><p>Preview of the winner announcement. Demo votes do not affect this example.</p>" +
      btn("Back to gallery", "phase=1;go(3)", "pill") +
      "</article></div>"
    );
  return (
    html +
    "<p>" +
    (3 - state.votes.length) +
    ' votes left · One per creation</p><div class="grid">' +
    entries()
      .map(
        (e, i) =>
          '<article class="card">' +
          photo(e) +
          "<small>" +
          esc(e.name) +
          " × " +
          shops[e.id][0] +
          "</small><h3>" +
          esc(e.title) +
          "</h3><p>" +
          esc(e.story) +
          '</p><div class="actions">' +
          btn(
            state.votes.includes(i) ? "✓ Voted" : "Vote",
            "vote(" + i + ")",
            state.votes.includes(i) ? "primary" : "pill",
          ) +
          btn("View", "entryDetail(" + i + ")", "quiet") +
          "</div></article>",
      )
      .join("") +
    "</div>"
  );
}
function photo(e) {
  return e.img
    ? '<img class="art" alt="Submitted creation" src="' + e.img + '">'
    : exhibit(e.id);
}
function join() {
  state.joined = true;
  save();
  go(3);
  modal(
    '<div class="eyebrow">Heritage Showdown · Entry pass</div><h2>You’re registered</h2><p>Show this pass to the maker before you start. Demo registration only.</p>' +
      btn("Browse workshops", "go(1)"),
  );
}
function vote(i) {
  if (state.votes.includes(i)) state.votes = state.votes.filter((v) => v !== i);
  else if (state.votes.length < 3) state.votes.push(i);
  else
    return modal(
      "<h2>All votes used</h2><p>Select a voted entry to withdraw its vote first.</p>",
    );
  save();
  let y = scrollY;
  go(3);
  scrollTo(0, y);
}
function entryDetail(i) {
  let e = entries()[i];
  modal(
    photo(e) +
      '<div class="eyebrow">Heritage Showdown · Jalan Besar</div><h2>' +
      esc(e.title) +
      "</h2><h3>" +
      esc(e.name) +
      " × " +
      shops[e.id][0] +
      "</h3><p>" +
      esc(e.story) +
      '</p><div class="actions">' +
      btn("Print display sign", "window.print()") +
      btn("Visit shop", "detail(" + e.id + ")", "pill") +
      "</div>",
  );
}
function formEntry() {
  if (!state.joined)
    return modal(
      "<h2>Get your entry pass</h2><p>Register before submitting a creation.</p>" +
        btn("Register & continue", "state.joined=true;save();formEntry()"),
    );
  modal(
    `<h2>Your creation</h2><form><label>Product name<input name="title" required maxlength="45"></label><label>Display name<input name="maker" required maxlength="24"></label><label>Collaborator<select name="shop">${shops.map((a, i) => '<option value="' + i + '">' + a[0] + "</option>").join("")}</select></label><label>Heritage inspiration and modern twist<textarea name="story" required maxlength="360"></textarea></label><label>Product photo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required></label><p>Only visible in this browser.</p><button class="primary">Add to gallery</button><small role="alert"></small></form>`,
  );
  dlg.querySelector("form").onsubmit = async (ev) => {
    ev.preventDefault();
    const form = ev.target,
      data = new FormData(form);
    try {
      const file = data.get("photo");
      if (file.size > 10000000) throw Error();
      const img = await createImageBitmap(file),
        c = document.createElement("canvas"),
        ratio = Math.min(1, 850 / Math.max(img.width, img.height));
      c.width = img.width * ratio;
      c.height = img.height * ratio;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      img.close();
      if (!dlg.open || !form.isConnected) return;
      state.entry = {
        title: data.get("title"),
        name: data.get("maker"),
        story: data.get("story"),
        id: +data.get("shop"),
        img: c.toDataURL("image/jpeg", 0.8),
      };
      save();
      phase = 1;
      go(3);
    } catch {
      form.querySelector("small").textContent =
        "Choose a readable photo under 10 MB.";
    }
  };
}
go(5);
