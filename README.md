# Besar Trails / Season 01

Open dist/index.html directly in Chrome or Edge. Run node build.cjs after editing the sources. For localhost use python -m http.server 8000 --bind 127.0.0.1 --directory dist and open http://127.0.0.1:8000/. Publish only dist including assets. No runtime installation or API key required.

- season.js contains the proposed stops, challenges, sessions, sample entries, coordinates and Singapore date boundaries. Keep shop and session indexes stable within each season. Change the season ID to isolate new data. Review campaign-specific wording, timings, assets, reward rules and gallery imagery before reusing the layout.
- campaign.js controls navigation, homepage chapters and the journal. guide.js supplies neighbourhood photographs, credits and stamps.
- map.js renders local OSM street lines and building markers with Leaflet. The plan uses proximity, not a pedestrian routing engine. Google Maps handles walking times and nearby panoramas online. The offline map is a limited extract, not turn-by-turn guidance.
- app.js manages browser storage, challenges, workshops and redemption. showdown.js includes the demo competition, uploads and voting.
- All phases can be previewed regardless of date. No real registration, reservations, QR verification, voting, uploads to a server or prizes. Data stays local to one browser origin. The first season reads existing besar1 records and saves a seasonal copy. Reset clears the demo and the old record.
- Verify partners, access, competition dates and image permissions before real-world use. Declare AI assistance with visualisation and code for the university submission.
