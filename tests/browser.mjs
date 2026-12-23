import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const baseURL = process.env.TEST_URL || "http://127.0.0.1:3412";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const errors = [];
const projects = ["aurora-finance", "noir-coffee-roasters", "atelier-one"].map(
  (s) => "/work/" + s,
);
const paths = ["/", "/services", "/work", ...projects, "/contact", "/privacy"];
const address = "francesca.dev@proton.me";
const sizes = [
  [1440, 900],
  [390, 844],
  [768, 1024],
  [320, 640],
  [360, 800],
  [720, 800],
  [740, 860],
  [820, 1080],
  [1024, 768],
  [1280, 720],
  [1900, 1080],
];
async function open([width, height], js = true, motion = false) {
  const page = await browser.newPage({
    baseURL,
    viewport: { width, height },
    isMobile: width < 900,
    hasTouch: width < 900,
    javaScriptEnabled: js,
    reducedMotion: motion ? "no-preference" : "reduce",
  });
  page.setDefaultTimeout(5500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url()]);
  });
  page.on("requestfailed", (r) => {
    const reason = r.failure()?.errorText;
    if (!js && r.resourceType() === "script" && reason === "csp") return;
    if (reason !== "net::ERR_ABORTED") errors.push([r.url(), reason]);
  });
  return page;
}
async function still(page) {
  assert.equal(
    await page.evaluate(
      () =>
        document.getAnimations().filter((a) => a.playState === "running")
          .length,
    ),
    0,
  );
  assert.equal(await page.locator("canvas").count(), 0);
}
async function theme(page, t) {
  const current = Number(await page.locator("html").getAttribute("data-theme"));
  const delta = t ^ current;
  if (delta & 1) await page.click("#light");
  if (delta & 2) await page.click("#winter");
  await page.waitForSelector('html[data-theme="' + t + '"]');
  assert.equal(
    await page.locator("#light").getAttribute("aria-pressed"),
    String(Boolean(t & 1)),
  );
  assert.equal(
    await page.locator("#winter").getAttribute("aria-pressed"),
    String(t >= 2),
  );
  assert.equal(await page.locator("header .festoon").isVisible(), t >= 2);
  assert.match(
    await page
      .locator(".coast")
      .evaluate((el) => getComputedStyle(el).backgroundImage),
    t >= 2 ? /winter.webp/ : /coast.webp/,
  );
}
async function inspect(size, js = true) {
  const p = await open(size, js);
  const [width] = size;
  const themes =
    js && [1440, 390, 768, 320, 1024].includes(width) ? [0, 1, 3, 2] : [0];
  for (const path of paths) {
    const res = await p.goto(path);
    assert.equal(res.status(), 200);
    if (js && path === "/contact") await p.waitForSelector("form");
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    if (js && [390, 1440].includes(width))
      await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const t of themes) {
      if (js) await theme(p, t);
      await still(p);
      const issues = await p.evaluate(() => {
        const failures = [];
        if (document.documentElement.scrollWidth > innerWidth)
          failures.push("Horizontal scroll");
        if (document.querySelectorAll("main h1").length !== 1)
          failures.push("Heading count");
        const canonical = document.querySelector("link[rel=canonical]")?.href;
        if (
          !canonical &&
          !document
            .querySelector("meta[name=robots]")
            ?.content.includes("noindex")
        )
          failures.push("Missing noindex");
        if (
          canonical &&
          (!canonical.startsWith("https://") ||
            new URL(canonical).pathname !== location.pathname)
        )
          failures.push("Wrong canonical");
        if (/localhost:|127\.0\.0\.1:/.test(document.head.innerHTML))
          failures.push("Local metadata");
        for (const node of document.querySelectorAll(
          "nav, h1,h2,h3,p,summary,button,a,label,legend,.label,.control,.tools,.channels,input,textarea",
        )) {
          if (
            !node.checkVisibility({ visibilityProperty: true }) ||
            !node.getClientRects().length
          )
            continue;
          const r = node.getBoundingClientRect();
          if (
            r.right > innerWidth + 1 ||
            r.left < -1 ||
            (node.scrollWidth > node.clientWidth + 2 && node.clientWidth > 0)
          )
            failures.push([
              node.className,
              node.textContent.slice(0, 45),
              r.left,
              r.right,
              node.scrollWidth,
              node.clientWidth,
            ]);
        }
        return failures;
      });
      if (issues.length) errors.push([width, path, t, issues]);
      if (js && [390, 1440].includes(width)) {
        const violations = await p.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        );
        if (violations.length) {
          console.log(width, path, t, violations);
          errors.push([width, path, t, violations]);
        }
      }
      if (projects.includes(path))
        await p
          .getByText("Concept / учебный проект", { exact: true })
          .waitFor();
    }
  }
  console.log(
    size,
    js ? "JS" : "No JS",
    themes.length * paths.length,
    "views checked",
    errors.length,
    "issues",
  );
  await p.close();
}
async function keyboard(p) {
  await p.keyboard.press("Tab");
  assert.equal(await p.locator(":focus").innerText(), "К содержанию");
  assert.equal(
    await p.locator(":focus").evaluate((e) => getComputedStyle(e).outlineStyle),
    "solid",
  );
  await p.keyboard.press("Enter");
  await p.waitForURL("**/#main");
  assert.equal(await p.evaluate(() => document.activeElement.id), "main");
}
async function actions(size, js) {
  const p = await open(size, js);
  const mobile = size[0] === 390;
  await p.goto("/");
  await keyboard(p);
  if (mobile) {
    await p.focus("#menu");
    await p.keyboard.press("Enter");
    await p.keyboard.press("Tab");
    assert.equal(await p.locator(":focus").innerText(), "Услуги");
    if (js) {
      await p.keyboard.press("Escape");
      assert.equal(await p.locator(":focus").getAttribute("id"), "menu");
      await p.tap("#menu");
    }
    await p.tap('header details a[href="/services"]');
    await p.waitForURL("**/services");
    await p.click("header .logo");
    await p.waitForURL(baseURL + "/");
  } else {
    await p.click('header>nav a[href="/#process"]');
    await p.waitForURL("**/#process");
    await p.waitForFunction(
      () =>
        Math.abs(document.getElementById("process").getBoundingClientRect().y) <
        3,
    );
  }
  await p.locator(".faq summary").nth(1).click();
  assert.ok(
    (await p.locator(".faq details").nth(1).getAttribute("open")) !== null,
  );
  await p.click('a[href="#console"]');
  await p.waitForURL("**/#console");
  if (js) {
    const active = async (i) => {
      await p.waitForSelector('[data-channel="' + i + '"][aria-pressed=true]');
      assert.equal(
        await p.locator("#panel .screen").getAttribute("href"),
        projects[i],
      );
    };
    await active(1);
    await p.click(".knob");
    await active(2);
    await p.click('[data-step="-1"]');
    await active(1);
    await p.click('[data-channel="0"]');
    await active(0);
    await p.keyboard.press("ArrowLeft");
    await active(2);
    await p.keyboard.press("ArrowRight");
    await active(0);
    assert.equal(await p.locator(":focus").getAttribute("data-channel"), "0");
    if (mobile) {
      const cdp = await p.context().newCDPSession(p);
      const r = await p.locator("#panel .screen").boundingBox();
      for (const [type, x] of [
        ["touchStart", 250],
        ["touchMove", 180],
        ["touchMove", 95],
        ["touchEnd", 0],
      ])
        await cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x ? [{ x, y: r.y + 40 }] : [],
        });
      await active(1);
    }
    await still(p);
    await p.click("#panel .screen");
    await p.waitForURL("**" + projects[mobile ? 1 : 0]);
    await p.click(".next .more");
    await p.waitForURL("**" + projects[mobile ? 2 : 1]);
    await p.click(".detail .more");
    await p.waitForURL("**/work");
    assert.equal(await p.locator(".gallery article").count(), 3);
  } else {
    assert.equal(await p.locator("#light").isVisible(), false);
    assert.equal(await p.locator(".knob").isVisible(), false);
    for (const path of projects)
      assert.ok(
        await p.locator('#panel a[href="' + path + '"]:visible').count(),
      );
  }
  await p.goto("/");
  await p.click('#services a[href="/services#redesign"]');
  await p.waitForURL("**/services#redesign");
  await p.click("#redesign .more");
  await p.waitForURL("**/contact?service=redesign");
  assert.equal(
    await p.locator("main .email").getAttribute("href"),
    "mailto:" + address,
  );
  if (!js) {
    assert.match(
      await p.locator("main .btn").getAttribute("href"),
      /^mailto:.*body=/,
    );
    await p.close();
    return;
  }
  await p.waitForSelector("form");
  assert.equal(await p.locator("input:checked").inputValue(), "redesign");
  await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await p.click('button[aria-label="Скопировать адрес"]');
  assert.equal(await p.evaluate(() => navigator.clipboard.readText()), address);
  await p.click("form .btn");
  assert.equal(await p.locator("#draft").count(), 0);
  const goal = "Перенести каталог & форму + поиск? #условия";
  await p.fill("[name=goal]", goal);
  await p.fill("[name=url]", baseURL);
  await p.fill("[name=reply]", "test@example.test");
  await p.fill("[name=client]", "Проверка");
  await theme(p, 3);
  assert.equal(await p.locator("[name=goal]").inputValue(), goal);
  await p.click("form button[type=submit]");
  await p.waitForSelector("#draft");
  assert.equal(await p.locator(":focus").getAttribute("id"), "draft-title");
  const url = new URL(await p.locator("#draft a.btn").getAttribute("href"));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, address);
  const body = url.searchParams.get("body");
  for (const value of [goal, baseURL, "Проверка", "test@example.test"])
    assert.ok(body.includes(value));
  await p.click("#copy");
  await p.getByText("Текст скопирован.").waitFor();
  assert.equal(
    (await p.evaluate(() => navigator.clipboard.readText())).replaceAll(
      "\r",
      "",
    ),
    body.replaceAll("\r", ""),
  );
  const [download] = await Promise.all([
    p.waitForEvent("download"),
    p.click("[download]"),
  ]);
  assert.equal(await readFile(await download.path(), "utf8"), body);
  await p.fill("[name=goal]", "Другая задача");
  assert.equal(await p.locator("#draft").count(), 0);
  await p.close();
}
async function checkApproach(size) {
  const page = await open(size, true, true);
  await page.goto("/#process");
  const region = page.locator("#process");
  const stage = region.locator("[data-motion] > div").first();
  await stage.waitFor();
  const links = region.getByRole("navigation").getByRole("link");
  const order = [1, 2, 3, 4, 3, 2, 1];
  for (const step of order) {
    await region.locator(`#approach-${step}`).evaluate((element, mobile) => {
      const stageHeight =
        element.closest("[data-motion]").firstElementChild.offsetHeight;
      const readingPosition = mobile ? stageHeight + 45 : innerHeight * 0.28;
      window.scrollTo({
        top: scrollY + element.getBoundingClientRect().top - readingPosition,
        behavior: "instant",
      });
    }, size[0] <= 760);
    await region.locator(`[data-motion][data-phase="${step}"]`).waitFor();
    assert.equal(
      await links.nth(step - 1).getAttribute("aria-current"),
      "step",
    );
  }

  const launch = region.locator("#approach-4");
  await links.last().focus();
  await page.keyboard.press("Enter");
  await page.waitForURL("**/#approach-4");
  await region.locator('[data-motion][data-phase="4"]').waitFor();
  assert.equal(
    await launch.evaluate((element) => element === document.activeElement),
    true,
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await stage.waitFor({ state: "detached" });
  assert.equal(await region.locator("li h3:visible").count(), 4);
  await still(page);
  await page.close();

  const staticPage = await open(size, false);
  await staticPage.goto("/#process");
  const section = staticPage.locator("#process");
  assert.equal(await section.locator("[data-motion]").count(), 0);
  assert.equal(await section.locator("li p:visible").count(), 4);
  await section.getByRole("navigation").getByRole("link").last().click();
  await staticPage.waitForURL("**/#approach-4");
  assert.equal(
    await section
      .locator("#approach-4")
      .evaluate((element) => element.matches(":target")),
    true,
  );
  await staticPage.close();
}

async function checkCaseImages(size) {
  const page = await open(size);
  for (const project of projects) {
    await page.goto(project);
    const captures = page.locator("main a[href$='.webp']:has(img)");
    assert.equal(await captures.count(), 4);
    for (const capture of await captures.all()) {
      const image = capture.locator("img");
      const src = await image.getAttribute("src");
      assert.equal(await capture.getAttribute("href"), src);
      await capture.focus();
      await page.keyboard.press("Enter");
      const viewer = page.locator("dialog[open]");
      await viewer.waitFor();
      assert.equal(await viewer.locator("img").getAttribute("src"), src);
      assert.equal(await viewer.locator("a").getAttribute("href"), src);
      assert.ok(
        await viewer.evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "hidden" });
      assert.ok(await capture.evaluate((el) => document.activeElement === el));
    }
  }
  await page.close();
}

async function checkFaq(size) {
  const page = await open(size, true, true);
  await page.goto("/#questions");
  const question = page.locator("#questions details").nth(1);
  const summary = question.locator("summary");
  await summary.click();
  assert.equal(await question.evaluate((el) => el.open), true);
  const supportsAnimation = await question.evaluate(
    () =>
      CSS.supports("selector(::details-content)") &&
      CSS.supports("interpolate-size: allow-keywords"),
  );
  if (supportsAnimation) {
    const transition = await question.evaluate(
      (el) => getComputedStyle(el, "::details-content").transition,
    );
    assert.match(transition, /block-size 0\.29s/);
  }
  await summary.focus();
  await page.keyboard.press("Space");
  assert.equal(await question.evaluate((el) => el.open), false);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Enter");
  assert.equal(await question.evaluate((el) => el.open), true);
  await still(page);
  await page.close();
}

async function checkRouteSignal() {
  const page = await open([1440, 900], true, true);
  await page.goto("/");
  const running = () =>
    page.evaluate(() =>
      document
        .getAnimations()
        .some(({ id }) => id === "francesca-route-signal"),
    );
  const waitForSweep = () =>
    page.waitForFunction(() =>
      document
        .getAnimations()
        .some(({ id }) => id === "francesca-route-signal"),
    );

  assert.equal(await running(), false);
  await page.locator('header > nav a[href="/services"]').focus();
  await page.keyboard.press("Enter");
  await waitForSweep();
  await page.evaluate(() => {
    const sweep = document
      .getAnimations()
      .find((a) => a.id === "francesca-route-signal");
    sweep.pause();
  });
  assert.equal(new URL(page.url()).pathname, "/");

  // A second link during closing replaces the first destination.
  await page.locator('header > nav a[href="/work"]').click();
  await page.evaluate(() =>
    document
      .getAnimations()
      .find((a) => a.id === "francesca-route-signal")
      .finish(),
  );
  await page.waitForURL("**/work");
  await page.getByRole("heading", { level: 1, name: "Проекты" }).waitFor();
  await page
    .locator("#route-window[data-phase]")
    .waitFor({ state: "detached" });
  await page.goBack();
  await page.waitForURL("**/");
  assert.equal(await running(), false);
  await page.goForward();
  await page.waitForURL("**/work");
  assert.equal(await running(), false);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator('header > nav a[href="/contact"]').click();
  await page.waitForURL("**/contact");
  assert.equal(await running(), false);
  await page.click('header > nav a[href="/#process"]');
  await page.waitForURL("**/#process");
  assert.equal(await running(), false);
  await page.close();
}

async function transition(size) {
  const p = await open(size, true, true);
  await p.goto("/");
  await p.click("#winter");
  await p.waitForSelector("canvas.winter-particles");
  await p.waitForFunction(
    () =>
      document
        .querySelector("canvas")
        ?.getContext("2d")
        .getImageData(0, 0, 1, 1).data[3] > 220,
  );
  await p.waitForSelector('html[data-theme="2"]');
  await p.waitForSelector("canvas", { state: "detached", timeout: 6500 });
  await theme(p, 3);
  await p.waitForFunction(() =>
    document
      .getAnimations()
      .some(
        (animation) =>
          animation.animationName === "light-reveal" &&
          animation.effect
            ?.getKeyframes()
            .every((frame) => "clipPath" in frame),
      ),
  );
  await p.reload();
  await p.waitForSelector("#light[aria-pressed=true]");
  await theme(p, 1);
  await p.waitForSelector("canvas", { state: "detached" });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await theme(p, 2);
  await still(p);
  await p.close();
}
try {
  await checkRouteSignal();
  await inspect(sizes[0]);
  for (const size of sizes.slice(0, 2)) {
    await checkApproach(size);
    await checkFaq(size);
    await checkCaseImages(size);
    await transition(size);
    for (const js of [true, false]) await actions(size, js);
    console.log(
      "Transitions, keyboard, navigation, projects, brief and no-JS",
      size,
      "OK",
    );
  }
  for (const size of sizes.slice(1)) await inspect(size);
  for (const size of sizes.slice(0, 2)) await inspect(size, false);
  const { request } = await browser.newContext({ baseURL });
  for (const path of ["/work/no-such-project", "/not-found-check"])
    assert.equal((await request.get(path)).status(), 404, path);
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    "/icon",
    "/apple-icon",
    "/share-image",
  ])
    assert.equal((await request.get(path)).status(), 200, path);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const robots = await (await request.get("/robots.txt")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  const home = await (await request.get("/")).text();
  const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical) {
    const production = new URL(canonical);
    assert.ok(robots.includes(new URL("/sitemap.xml", production).href));
    for (const url of urls) {
      assert.equal(new URL(url).origin, production.origin);
      assert.equal((await request.get(new URL(url).pathname)).status(), 200);
    }
    assert.ok(urls.includes(production.href));
  } else {
    assert.deepEqual(urls, []);
    assert.doesNotMatch(robots, /Sitemap:/i);
  }
  assert.deepEqual(errors, []);
  console.log("Routes, console, resources, navigation and axe OK");
} finally {
  await browser.close();
}
