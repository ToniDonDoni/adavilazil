const puppeteer = require("puppeteer-core");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    headless: true,
    args: ["--disable-gpu"],
  });
  try {
    const page = await b.newPage();
    page.on("pageerror", (e) => {
      throw e;
    });
    await page.setViewport({ width: 1080, height: 1920 });
    await page.goto(pathToFileURL(process.cwd() + "/index.html").href);
    await page.evaluate(() => document.fonts.ready);
    for (const name of ["serial", "control", "concealment"]) {
      await page.evaluate((name) => study(name), name);
      await page.screenshot({
        path: "images/" + name + ".png",
        clip: { x: 0, y: 0, width: 1080, height: 1080 },
      });
    }
    for (const t of [
      0,
      1.9,
      3.4,
      4.9,
      6,
      8.9,
      11,
      14,
      16,
      19,
      22.8,
      24.9,
      28.5,
      899 / 30,
    ]) {
      const data = await page.evaluate((t) => {
        window.__timelines.one.seek(t);
        if (t === 0) paint(0);
        return stage.toDataURL("image/jpeg", 0.95).split(",")[1];
      }, t);
      fs.writeFileSync(
        "build/frame-" + String(Math.round(t * 100)).padStart(4, "0") + ".jpg",
        Buffer.from(data, "base64"),
      );
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
