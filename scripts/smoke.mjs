import { chromium } from "playwright-core";
import { createServer } from "node:http";
import fs from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
const dir = process.env.SCREENSHOT_DIR || "screenshots";
fs.mkdirSync(dir, { recursive: true });
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }
  if (p.split("/").includes("..")) return res.writeHead(403).end();
  let file =
    "out" + (p === "/" ? "/index" : p) + (p.includes(".") ? "" : ".html");
  if (!fs.existsSync(file)) console.log(file);
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.setHeader(
    "Content-Type",
    {
      html: "text/html",
      js: "application/javascript",
      css: "text/css",
      woff2: "font/woff2",
    }[file.split(".").pop()] || "application/octet-stream",
  );
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
let browser;
try {
  browser = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--headless=new", "--remote-debugging-port=0"],
    headless: true,
  });
  let desktop = { width: 1440, height: 1100 },
    page = await browser.newPage({ viewport: desktop, deviceScaleFactor: 2 }),
    errors = [];
  page.setDefaultTimeout(6000);
  page.on("pageerror", console.error);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  async function go(path) {
    await page.goto("http://127.0.0.1:" + server.address().port + path);
    await page.waitForFunction(() => window.__qscEvents?.length);
    await page.evaluate(() => document.fonts.ready);
  }
  async function shot(name) {
    await page.mouse.move(1, 1);
    await page.screenshot({ path: join(dir, name + ".png") });
    console.log(name);
  }
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "1020cal91mx";
  const clarityRequests = [];
  await page.route("https://www.clarity.ms/**", async (route) => {
    clarityRequests.push(route.request().url());
    await route.fulfill({
      contentType: "application/javascript",
      body: "window.clarityStubLoaded=true",
    });
  });
  await go("/");
  await shot("01-home-classroom-desktop");
  await click("Essential Only");
  await click("Wedding / Event");
  assert.equal(await page.locator("[data-seat]").count(), 48);
  await click("Classroom");
  await click("Smart Shuffle");
  await page.getByText("All rules satisfied").waitFor();
  let seats = page.locator("[data-seat]"),
    before = await seats.first().textContent();
  await seats.first().click();
  await seats.nth(1).click();
  assert.equal(await seats.nth(1).textContent(), before);
  await click("Undo");
  assert.equal(await seats.first().textContent(), before);
  await seats.first().dragTo(seats.nth(2));
  assert.equal(await seats.nth(2).textContent(), before);
  await click("Undo");
  await click("Export");
  for (let ext of ["CSV", "PNG"]) {
    let pending = page.waitForEvent("download");
    await click("Download " + ext);
    let file = await pending;
    assert.equal(
      file.suggestedFilename(),
      "fastseatingchart." + ext.toLowerCase(),
    );
    assert(fs.statSync(await file.path()).size > 100);
  }
  assert(
    await page.evaluate(() =>
      ["tool_start", "tool_complete", "result_download"].every((n) =>
        window.__qscEvents.some((e) => e.event === n),
      ),
    ),
  );
  await go("/wedding-seating-chart-maker");
  assert(
    !(await page.locator("[data-seat] text").allTextContents()).some((t) =>
      t.includes("…"),
    ),
  );
  await shot("02-wedding-mode-desktop");
  await page.setViewportSize({ width: 390, height: 1200 });
  await go("/");
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  assert.equal(await page.locator("header a:visible").count(), 5);
  await shot("03-home-mobile");
  await page.setViewportSize(desktop);
  await go("/random-seating-chart-generator");
  await click("Smart Shuffle");
  await page.getByText("All rules satisfied").waitFor();
  await shot("04-random-shuffler");
  await go("/templates/classroom-group-pods-seating-chart");
  await page.setViewportSize({ width: 1440, height: 1600 });
  assert(
    await page
      .locator(".guide h2")
      .first()
      .evaluate((el) => el.getBoundingClientRect().bottom < 1350),
  );
  await shot("05-template-pods");
  await go("/");
  const names = ["Benji", "Chloe", "Drew", "Erin", "Faith", "Grace"];
  await click("Clear & paste your own list");
  await page.locator('textarea[name="names"]').fill(names.join("\n"));
  await click("Replace & Auto-Seat");
  assert.equal(await page.locator(".side small").innerText(), "6/6 seated");
  const firstRow = (await seats.locator("text").allTextContents()).slice(0, 6);
  assert.deepEqual([...firstRow].sort(), names);
  for (const [index, expected] of [
    [0, "1 rule violation"],
    [2, "2 rule violations"],
  ]) {
    await click("+ Add rule");
    await page.locator('select[name="type"]').selectOption("keep-apart");
    await page
      .locator('select[name="personAId"]')
      .selectOption({ label: firstRow[index] });
    await page
      .locator('select[name="personBId"]')
      .selectOption({ label: firstRow[index + 1] });
    await click("Add rule");
    assert.equal(await page.getByRole("status").innerText(), expected);
  }
  console.log(
    "Immediate seating and singular/plural adjacent rule badges passed",
  );
  const measurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-0GEDEK0ZKG";
  if (measurementId) {
    let requests = 0;
    await page.route("https://www.googletagmanager.com/**", async (route) => {
      requests++;
      assert.equal(
        new URL(route.request().url()).searchParams.get("id"),
        measurementId,
      );
      await route.fulfill({
        contentType: "application/javascript",
        body: "window.gaStubLoaded=true",
      });
    });
    assert.equal(await page.evaluate(() => typeof window.gtag), "undefined");
    await page.goto("http://127.0.0.1:" + server.address().port + "/about");
    await page.waitForLoadState("networkidle");
    assert.equal(clarityRequests.length, 0);
    await page.evaluate(() => localStorage.removeItem("consent"));
    await go("/");
    assert.equal(requests, 0);
    await click("Accept");
    await page.waitForFunction(() => window.gaStubLoaded);
    await click("Smart Shuffle");
    await click("Export");
    await Promise.all([page.waitForEvent("download"), click("Download CSV")]);
    assert.deepEqual(
      await page.evaluate(() =>
        window.dataLayer.filter((x) => x[0] === "event").map((x) => x[1]),
      ),
      ["tool_start", "tool_complete", "result_download"],
    );
    await page.keyboard.press("Escape");
    await page.evaluate(() => {
      window.gtag = () => {
        throw new Error("Analytics blocked");
      };
    });
    await click("Smart Shuffle");
    await page.getByText("All rules satisfied").waitFor();
    for (const [, url] of fs
      .readFileSync("out/sitemap.xml", "utf8")
      .matchAll(/<loc>(.*?)<\/loc>/g)) {
      await page.goto(
        "http://127.0.0.1:" + server.address().port + new URL(url).pathname,
      );
      await page.waitForFunction(() => window.gaStubLoaded);
      const info = ["/about", "/contact", "/privacy-policy", "/terms"].includes(
        new URL(url).pathname,
      );
      if (info && clarityId)
        await page.waitForFunction(() => window.clarityStubLoaded);
      assert.deepEqual(
        await page
          .locator('script[src^="https://www.clarity.ms/"]')
          .evaluateAll((nodes) => nodes.map((node) => [node.src, node.async])),
        info && clarityId
          ? [["https://www.clarity.ms/tag/" + clarityId, true]]
          : [],
      );
      assert(
        await page.evaluate(
          () =>
            window.dataLayer.filter((x) => x[0] === "config").length === 1 &&
            window.dataLayer.filter((x) => x[1] === "tool_start").length ===
              Number(!!document.querySelector(".studio")),
        ),
      );
    }
    assert.equal(requests, 19);
    assert.deepEqual(
      clarityRequests,
      clarityId ? Array(4).fill("https://www.clarity.ms/tag/" + clarityId) : [],
    );
    console.log("Clarity consent, async loader and studio exclusion verified");
    console.log(
      "GA4 consent and queue verified across 18 routes with intercepted script",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
