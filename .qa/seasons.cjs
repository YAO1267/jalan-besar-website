const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1440, 375, 768]) {
      const p = await b.newPage({
        viewport: { width, height: 910 },
        reducedMotion: "reduce",
        deviceScaleFactor: 0.55,
      });
      p.setDefaultTimeout(5000);
      const errors = [];
      p.on("pageerror", (e) => {
        console.error(e);
        errors.push(e);
      });
      const shot = async (name) => {
        await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: name + width + ".png" });
        assert(
          await p.evaluate(() => document.body.scrollWidth <= innerWidth),
          name,
        );
      };
      const click = (s) => p.locator(s).first().click();
      await p.goto("http://localhost:8000/?v=seasons");
      assert.equal(await p.evaluate(() => season.id), "03");
      for (let q = 1; q <= 4; q++) {
        await click("header .season");
        await click("a.editionLink:nth-of-type(" + q + ")");
        await p.waitForURL("**/?season=0" + q);
        if (q === 2) await shot("cover");
        await click("nav button:nth-child(2)");
        if (q === 1) await shot("work");
        await click(".card button");
        if (q !== 3) {
          assert.equal(await p.locator("#slot").count(), 0);
          await click("dialog .primary");
          assert.equal(await p.locator(".themeStory").count(), 1);
          await click(".tabs button:nth-child(2)");
          assert.equal(
            await p
              .locator(".gallery .primary,.gallery .pill,.submitLink")
              .count(),
            0,
          );
          await click("nav button:nth-child(3)");
          assert.equal(
            await p
              .locator(".book")
              .getByText(/Redeem$|Find a stop/)
              .count(),
            0,
          );
          continue;
        }
        await click("dialog .primary");
        await click("dialog .primary");
        assert.equal(
          await p.getAttribute(".submitLink", "href"),
          "https://forms.gle/zVvwshYxtg119udq9",
        );
        await click(".tabs button");
        await shot("show");
        await click(".tabs button:nth-child(3)");
        assert.equal(await p.evaluate(() => state.votes.length), 0);
        await click(".gallery .actions button");
        await click("dialog .primary");
        await click(".gallery article:nth-child(2) .actions button");
        await click("dialog .primary");
        assert.deepEqual(await p.evaluate(() => state.votes), [1]);
        await p.reload();
        assert.deepEqual(await p.evaluate(() => state.votes), [1]);
        await click("nav button:nth-child(3)");
        assert((await p.textContent(".book")).includes("Season 0" + q));
      }
      await p.goto("http://localhost:8000/");
      await click("nav button");
      await p.waitForSelector(".shopPin");
      assert.equal(await p.locator("#modes button").count(), 2);
      await click('[data-stop="1"] button');
      await shot("map");
      await click("#stopNote .quiet");
      await click("dialog .round");
      await click(width > 800 ? ".stampCall button" : ".mobileStamp button");
      assert((await p.textContent("dialog")).includes("Stamp challenge"));
      await click("dialog .round");
      await click(".mapSwitch");
      await click('[data-stop="0"] button');
      await shot("flat");
      await click(".resetMap");
      await click("#stopNote .row button");
      assert(await p.locator("#stopNote").isHidden());
      assert.equal(errors.length, 0);
      console.log(width, "passed");
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
