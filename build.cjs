const fs = require("node:fs");
const read = (name) => fs.readFileSync(name, "utf8");
fs.mkdirSync("dist", { recursive: true });
fs.cpSync("assets", "dist/assets", { recursive: true });
fs.writeFileSync(
  "dist/index.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Besar Trails · Jalan Besar</title><link rel="stylesheet" href="assets/leaflet.css"><script src="assets/leaflet.js"></script><script src="assets/roads.js"></script><style>${read("style.css")}${read("edition.css").trim()}${read("explore.css").trim()}</style><body><script src="assets/plots.js"></script><header></header><main></main><dialog></dialog><div role="status"></div><script>${read("season.js")}\n${read("map.js")}\n${read("guide.js")}\n${read("app.js") + "\n" + read("showdown.js")}\n${read("explore.js")}\n${read("district.js")}\n${read("explore3d.js")}\n${read("campaign.js")}</script></body></html>`,
);
