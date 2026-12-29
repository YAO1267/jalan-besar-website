# Besar Trails / 2026–27

## GitHub Pages

1. In [Settings → Pages](https://github.com/YAO1267/jalan-besar-website/settings/pages), set **Build and deployment → Source** to **GitHub Actions**.
2. Push `.github/workflows/pages.yml` to `main`. Each push to `main` rebuilds the site with Node 22 and publishes only the fresh `dist` output. No dependency installation or custom secrets are needed.
3. Check [Deploy Besar Trails to GitHub Pages](https://github.com/YAO1267/jalan-besar-website/actions/workflows/pages.yml). To retry after enabling Pages, select **Run workflow** on `main`.
4. After deployment, open [Besar Trails](https://yao1267.github.io/jalan-besar-website/). Keep assets and internal links relative so they resolve under the repository path.

Pages serves static files. Browser progress and votes on localhost do not transfer to the published site, and votes are not aggregated across visitors.

## Local development

Season 03 is the configured ongoing edition. Seasons 01 and 02 are archives and 04 is a preview. The default is controlled by currentEdition in season.js (zero-based). Dates are editorial and do not automatically advance the season or gate individual phases.

Open dist/index.html directly in Chrome or Edge. Run node build.cjs after editing the sources. For localhost use python -m http.server 8000 --bind 127.0.0.1 --directory dist and open http://127.0.0.1:8000/. Publish only dist including assets. No runtime installation or API key required.

- season.js contains the proposed stops, challenges, sessions, sample entries, coordinates and Singapore date boundaries. Keep shop and session indexes stable within each season. Change the season ID to isolate new data. Review campaign-specific wording, timings, assets, reward rules and gallery imagery before reusing the layout.
- campaign.js controls navigation, homepage chapters and the journal. guide.js supplies neighbourhood photographs, credits and stamps.
- map.js renders local OSM street lines and building markers with Leaflet. The plan uses proximity, not a pedestrian routing engine. Google Maps handles walking times and nearby panoramas online. The offline map is a limited extract, not turn-by-turn guidance.
- app.js manages browser storage, challenges, workshops and redemption. showdown.js links to the external Google Form. Form responses do not automatically update the gallery.
- All phases can be previewed regardless of date. No real registration, reservations, QR verification, voting, uploads to a server or prizes. Apart from the external form, progress stays local to one browser origin. The header links to ?season=01 through ?season=04. One changeable vote per season is stored locally. Only the last valid selection from an older multi-vote record is retained. The first season reads existing besar1 records and saves a seasonal copy. Reset clears the demo and the old record.
- Verify partners, access, competition dates and image permissions before real-world use. Declare AI assistance with visualisation and code for the university submission.
## Explore in 3D

Open Explore and select Fit stops for the neighbourhood view. The opening shot focuses on the first storefront. Select a marker or list item to approach a shop. In Overview, drag to orbit, Shift-drag to pan, and scroll or pinch to zoom. In Walk, drag to look and tap nearby streets. With the scene focused, use arrows or WASD to move, Shift and arrows to look. Choose 2D map for the original directory map. A dashed itinerary indicates the visit order only. Use each Google Maps link for real walking directions and times.

The static build includes Three.js, loaded on demand. No key, paid service or additional server is needed. The packaged files work locally and on static hosting. Browser graphics support and speed vary. Free movement is bounded and street movement approximates road corridors. Geometry, store signs, lane widths, roof heights and vegetation are illustrative. The model is unsuitable for wayfinding, accessibility checks or determining operating status.

- explore.js connects the seasonal shops to the permanent OSM plots via address, way ID, two frontage vertices, visual style and marker height. Update frontages when addresses change. Keep season.js shop IDs stable for progress, sessions and entries. For a new edition change the season ID before assigning new indices.
- district.js generates textured, instanced architecture. Add a visual variant for a new shop type here. Check its view from the lane in both phone and desktop layouts. For areas beyond the current extract update assets/plots.js and assets/roads.js with appropriately licensed data.
- explore3d.js manages camera controls, interaction and cleanup. explore.css scopes the controls. map.js retains Leaflet, planning, photos, shared details and links. The tour pauses for each stop until the visitor chooses Next. Visiting a shop never awards a stamp.
- Build with node build.cjs. Browser regression scripts .qa/seasons.cjs and .qa/layout.cjs use the local Chrome and Playwright setup in this workspace.
