import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { resolve } from "node:path";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const base = "https://portfolio.test/myportfolio/";
  await page.route("**/*", async (route) => {
    const url = route.request().url();
    if (!url.startsWith(base)) {
      errors.push(url);
      return route.abort();
    }
    const file = url.slice(base.length) || "index.html";
    await route.fulfill({ path: resolve("dist", file) });
  });
  await page.goto(base);
  await page.waitForSelector('canvas[style*="opacity: 1"]');
  const halo = page.locator(".cursor-halo");
  await page.mouse.move(900, 250);
  const cursor = await halo.evaluate((el) => {
    const { x, y } = el.getBoundingClientRect();
    return {
      x,
      y,
      display: getComputedStyle(el).display,
      events: getComputedStyle(el).pointerEvents,
      ring: getComputedStyle(el, "::before").width,
      theme: getComputedStyle(
        document.elementFromPoint(x, y),
      ).cursor.startsWith("url("),
    };
  });
  assert.deepEqual(cursor, {
    x: 900,
    y: 250,
    display: "block",
    events: "none",
    ring: "36px",
    theme: true,
  });
  const ringScale = () =>
    halo.evaluate((el) => getComputedStyle(el, "::before").scale);
  await page.locator(".social a").first().hover();
  assert.equal(await ringScale(), "1.35");
  await page.mouse.down();
  assert.equal(await ringScale(), "0.85");
  await page.mouse.move(900, 250);
  await page.mouse.up();
  await page.mouse.move(-5, -5);
  await halo.waitFor({ state: "hidden" });
  await page.emulateMedia({ forcedColors: "active" });
  await page.mouse.move(800, 340);
  assert.equal(
    await halo.evaluate((el) => getComputedStyle(el).display),
    "none",
  );
  await page.emulateMedia({ forcedColors: "none" });
  const fireflies = page.locator(".fireflies");
  const firstLight = fireflies.locator("i").first();
  assert.equal(await firstLight.evaluate((el) => el.getAnimations().length), 0);
  assert.equal(
    await fireflies.evaluate((el) => getComputedStyle(el).pointerEvents),
    "none",
  );
  const current = page.locator('.project-details[aria-hidden="false"]');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const dimensions = () =>
      page.locator("#projets").evaluate((section) => {
        const box = section.getBoundingClientRect();
        return [
          box.height,
          ...[
            ".split",
            ".screen",
            ".project-details:not([inert])",
            ".controls button:last-child",
          ].map((selector) => {
            const rect = section
              .querySelector(selector)
              .getBoundingClientRect();
            return [rect.width, rect.height, rect.x, rect.y - box.y].map(
              Math.round,
            );
          }),
        ];
      });
    const initial = await dimensions();
    const seen = new Set();
    for (let i = 0; i < 6; i++) {
      seen.add(await current.locator("h3").innerText());
      await page.getByRole("button", { name: "Projet suivant" }).click();
      assert.deepEqual(
        await dimensions(),
        initial,
        "Project size changed at " + width,
      );
    }
    assert.equal(seen.size, 6);
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  assert.equal(await current.locator("h3").innerText(), "SafeRoute");
  assert.match(
    await current.locator("p").innerText(),
    /J’ai participé.*équipe/,
  );
  await page.getByRole("button", { name: "Projet suivant" }).click();
  assert.equal(await current.locator("h3").innerText(), "Flu Predictor");
  assert.equal(await page.locator(".project-badge").innerText(), "Hackathon");
  const badges = await current.locator(".tags span").allTextContents();
  assert(badges.includes("scikit-learn"));
  assert(!badges.includes("Machine Learning"));
  assert.match(
    await current.locator("p").innerText(),
    /notre équipe.*J’ai contribué aux scripts Python/,
  );
  assert.match(await page.locator(".controls").innerText(), /02 \/ 06/);
  await page.getByRole("button", { name: "Projet suivant" }).click();
  await page.locator(".project.clock").waitFor();
  await page.evaluate(() => window.scrollTo(0, 0));
  const project = page.locator(".mock");
  assert.equal(
    await project.evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(
    () => document.querySelector(".fireflies i").getAnimations().length === 3,
  );
  const position = () =>
    firstLight.evaluate((el) => el.getBoundingClientRect().x);
  const start = await position();
  await page.waitForFunction(
    (x) =>
      document.querySelector(".fireflies i").getBoundingClientRect().x !== x,
    start,
  );
  const counts = [];
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 800 });
    counts.push(await fireflies.locator("i:visible").count());
    assert.equal(
      await fireflies.evaluate((el) => getComputedStyle(el).position),
      "fixed",
    );
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForSelector(
      '.mock[data-entry="bottom"]:not([data-visible])',
    );
    assert.equal(
      await project.evaluate((el) => getComputedStyle(el).opacity),
      "0",
    );
    for (const direction of ["bottom", "top"]) {
      await project.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await page.waitForSelector(".mock[data-visible]");
      assert.equal(await project.getAttribute("data-entry"), direction);
      const state = await project.evaluate(async (el) => {
        const style = getComputedStyle(el);
        const animation = style.animationName;
        const bars = [...el.querySelectorAll("rect")];
        const delays = bars.map((bar) => getComputedStyle(bar).animationDelay);
        await Promise.all(
          el.getAnimations({ subtree: true }).map((a) => a.finished),
        );
        return { animation, delays, opacity: style.opacity };
      });
      assert.equal(state.animation, "reveal-content");
      assert.equal(state.opacity, "1");
      assert.equal(new Set(state.delays).size, 7);
      if (direction === "top") break;
      await page.evaluate(() =>
        document
          .querySelector("#parcours")
          .scrollIntoView({ behavior: "instant" }),
      );
      await page.waitForSelector('.mock[data-entry="top"]:not([data-visible])');
    }
  }
  assert.deepEqual(counts, [12, 6]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () => !document.querySelector(".fireflies i").getAnimations().length,
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 800 });
    const masks = [];
    for (const fraction of [0.7, 0.5, 0.3, 0.5]) {
      const mask = await page.evaluate(async (fraction) => {
        const section = document.querySelector("#parcours");
        window.scrollBy(
          0,
          section.getBoundingClientRect().top - innerHeight * fraction,
        );
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        return getComputedStyle(section, "::before").maskImage;
      }, fraction);
      masks.push(mask);
    }
    assert.equal(new Set(masks).size, 3);
    assert.equal(masks[1], masks[3]);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  for (const width of [1440, 1024, 851, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
  }
  await page.evaluate(() =>
    document.querySelector("#expertise").scrollIntoView(),
  );
  const filters = page.locator(".filters button");
  const panel = page.locator("#skills-panel");
  assert.equal(await filters.count(), 6);
  for (const [i, skill] of [
    "React Native",
    "NestJS",
    "SQL",
    "Docker Compose",
    "Authentification JWT",
    "Git",
  ].entries()) {
    await filters.nth(i).click();
    await panel.getByText(skill, { exact: true }).waitFor();
    if (skill === "Authentification JWT") {
      assert.deepEqual(await panel.locator("li").allTextContents(), [
        "Sécurité applicative (OWASP)",
        "Pentesting",
        "Protocoles réseau",
        "Authentification JWT",
        "Cryptographie",
      ]);
      assert.match(
        await panel.locator("p").innerText(),
        /Notions.*pentesting.*cryptographie/,
      );
    }
    assert.equal(
      await panel.locator("h3").textContent(),
      await filters.nth(i).textContent(),
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  assert(await page.locator(".filters").evaluate((row) => row.scrollLeft > 0));
  await page.getByRole("button", { name: "Catégorie suivante" }).click();
  await panel.getByText("React Native", { exact: true }).waitFor();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByRole("button", { name: "Catégorie précédente" }).click();
  await page.waitForFunction(() => {
    const row = document.querySelector(".filters");
    const selected = row.querySelector("[aria-pressed=true]");
    return (
      getComputedStyle(row).scrollBehavior === "smooth" &&
      row.scrollLeft > 0 &&
      selected.getBoundingClientRect().right <=
        row.getBoundingClientRect().right + 1
    );
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Catégorie suivante" }).click();
  await filters.first().press("ArrowRight");
  await panel.getByText("NestJS", { exact: true }).waitFor();
  await page.locator(".controls button").last().click();
  await page
    .getByText("Personal Budget Tracker", { exact: true })
    .last()
    .waitFor();
  await page.getByRole("button", { name: "Projet suivant" }).click();
  assert.equal(
    await current.locator("h3").innerText(),
    "Infrastructure hybride sécurisée",
  );
  assert.match(
    await current.locator("p").innerText(),
    /deux centres de données.*J’ai automatisé.*DNS et DHCP/,
  );
  assert.equal(await page.locator('a[download], a[href*=".pdf" i]').count(), 0);
  await page.locator(".menu").click();
  await page.locator('nav a[href="#parcours"]').click();
  const internship = page
    .locator(".timeline article")
    .filter({ hasText: "Socializus" });
  assert.equal(await internship.locator(".missions li").count(), 3);
  assert.deepEqual(await internship.locator(".tags span").allTextContents(), [
    "React",
    "React Native",
    "Redux",
    "NestJS",
    "MongoDB",
  ]);
  await page.getByText("Formation", { exact: true }).click();
  await page.getByText("ENSA").first().waitFor();
  await page.locator(".menu").click();
  await page.locator(".contact").click();
  assert(page.url().endsWith("#contact"));
  await page.waitForSelector('#contact canvas[style*="opacity: 1"]');
  assert.equal(await page.locator("#contact h2").count(), 0);
  const details = page.locator("#contact .contact-details");
  assert.equal(
    await details
      .locator('a[href="https://github.com/Ayb-maarad"]')
      .innerText(),
    "GitHub",
  );
  assert.equal(await page.locator('a[href^="mailto:"]').count(), 1);
  assert.equal(await page.locator("#contact button").count(), 0);
  assert.deepEqual(
    await details.locator("a").evaluateAll((links) => links.map((a) => a.href)),
    ["mailto:ayoub.maarad@epitech.eu", "https://github.com/Ayb-maarad"],
  );
  assert.doesNotMatch(
    await page.locator("#contact").innerText(),
    /Roubaix|Permis B/,
  );
  await page.getByRole("link", { name: "Retour en haut" }).click();
  assert(page.url().endsWith("#accueil"));
  await page.addInitScript(
    () => (HTMLCanvasElement.prototype.getContext = () => null),
  );
  await page.goto(base);
  await page.reload();
  await page.locator(".controls button").first().click();
  await current.locator("h3").getByText("VIROLOGY").waitFor();
  const projectSkills = current.locator(".project-skills");
  assert.equal(await page.locator("#expertise .project-skills").count(), 0);
  for (const technique of [
    "Get-WinEvent",
    "Géolocalisation",
    "forêt aléatoire",
    "indicateurs de présence",
    "jetons JWT",
    "résolution DNS",
  ]) {
    assert.deepEqual(await projectSkills.locator("dt").allTextContents(), [
      "Techniques étudiées",
    ]);
    assert((await projectSkills.locator("dd").innerText()).includes(technique));
    await page.getByRole("button", { name: "Projet suivant" }).click();
  }
  assert.equal(await page.locator("img").count(), 0);
  assert.deepEqual(errors, []);
  console.log("Portfolio checks passed.");
} finally {
  await browser.close();
}
