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
  document
    .querySelectorAll(".gallery .actions button:first-child")
    [i]?.focus({ preventScroll: true });
}
function entryDetail(i) {
  let e = entries()[i];
  modal(
    photo(e) +
      '<div class="eyebrow">Heritage Showdown · ' +
      (e.img ? "Your submission" : "Sample entry · AI concept") +
      "</div><h2>" +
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
      phase = 2;
      go(3);
    } catch {
      form.querySelector("small").textContent =
        "Choose a readable photo under 10 MB.";
    }
  };
}

function showdown() {
  const now = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Singapore",
  }).format(new Date());
  const stage = season.dates.filter((d) => d <= now).length;
  const status = [
    "Opens 1 January",
    "Registration open",
    "Submissions open",
    "Entries closed",
    "Voting open",
    "Voting closed",
    "Winners announced",
    "Season complete",
  ][stage];
  const tabs = ["Overview", "Participate", "Gallery & voting", "Results"]
    .map((label, i) =>
      btn(label, "show(" + i + ")", phase === i ? "primary" : "pill"),
    )
    .join("");
  const head = `<div class="banner"><h1>Heritage Showdown</h1><p>${status}　 /　 Demo preview of all stages</p></div><div class="actions tabs">${tabs}</div>`;
  if (!phase) {
    const target = stage < 3 ? 1 : stage < 5 ? 2 : 3;
    return (
      head +
      `<div class="split"><div><h2>${season.title}</h2><p>Open to everyone. Pair up with a trail merchant, turn a heritage detail into a new product and submit a photograph with its story. Arrange a display with your maker.</p><p>People’s choice winners receive shop vouchers. No passport stamps required.</p>${btn(["", "Explore participation", "View gallery", "View results"][target], "show(" + target + ")")}</div><ol>${[
        "January — Choose a maker",
        "1–20 February — Submit",
        "1–25 March — Vote",
        "31 March — Results",
      ]
        .map((label, i) => {
          let t = [1, 2, 4, 6][i];
          return `<li class="${stage === t ? "current" : ""}">${label}<small>${stage < t ? "Upcoming" : stage === t ? "Now" : "Completed"}</small></li>`;
        })
        .join("")}</ol></div>`
    );
  }
  if (phase === 1)
    return (
      head +
      `<div class="split"><div><h2>Make an entry</h2><p>Register for free and show your entry pass to your maker.</p>${btn(state.joined ? "Show entry pass" : "Register for free", "join()")}<h3>Co-create</h3><p>Work directly with a shop or try a workshop.</p>${btn("Browse workshops", "go(1)", "pill")}<h3>Submit by 20 February</h3>${state.entry ? btn("Submitted · " + esc(state.entry.title), "entryDetail(3)") : btn("Submit a creation", "formEntry()")}</div><div><h2>Choose a maker</h2>${all.map(place).join("")}</div></div>`
    );
  if (phase === 3)
    return (
      head +
      `<div class="split">${photo(samples[1])}<div><p>Sample winner · People’s choice</p><h2>${samples[1].title}</h2><p>Kai × ${shops[2][0]}</p><p>Results on 31 March 2027. This preview is independent of demo votes.</p>${btn("Read the story", "entryDetail(1)")}<p>${btn("Back to gallery", "show(2)", "quiet")}</p><small>Season 01 has no previous winners.</small></div></div>`
    );
  return (
    head +
    `<p role="status">${3 - state.votes.length} votes left · One per creation. Sample entries use AI concept images.</p><div class="gallery">${entries()
      .map(
        (e, i) =>
          `<article>${photo(e)}<h2>${esc(e.title)}</h2><small>${esc(e.name)} × ${shops[e.id][0]}</small><p>${esc(e.story)}</p><div class="actions">${btn(state.votes.includes(i) ? "✓ Voted" : "Vote", "vote(" + i + ")", state.votes.includes(i) ? "primary" : "pill")}${btn("View", "entryDetail(" + i + ")", "quiet")}</div></article>`,
      )
      .join("")}</div>`
  );
}
