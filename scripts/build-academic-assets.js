// Regenerates the CV PDF and the social sharing card from a built site.
//   bundle exec jekyll build && node scripts/build-academic-assets.js _site
// Needs Playwright with Chromium. Commit the two files it writes.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const site = path.resolve(process.argv[2] || "_site");
const repo = path.resolve(__dirname, "..");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png" };
const origin = "https://arashsalehpourac.github.io";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ colorScheme: "light" });
  // Serve the local build under the production origin so PDF links are absolute.
  await page.route(origin + "/**", route => {
    let file = path.join(site, decodeURIComponent(new URL(route.request().url()).pathname));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: "" });
    route.fulfill({ body: fs.readFileSync(file), contentType: types[path.extname(file)] });
  });

  await page.goto(origin + "/cv/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(repo, "assets/cv/Arash-Salehpour-CV.pdf"),
    format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true,
  });

  const photo = fs.readFileSync(path.join(repo, "images/portrait-800.webp")).toString("base64");
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(origin + "/", { waitUntil: "networkidle" });
  await page.setContent(`<link rel="stylesheet" href="${origin}/assets/css/portfolio.css">
    <style>body{width:1200px;height:630px;overflow:hidden;display:grid;grid-template-columns:1fr 440px;background:#fff}
    div{padding:80px 56px;align-self:center}h1{font-size:76px;font-weight:500;line-height:1.05}p{font-size:30px;line-height:1.4;margin-top:28px;color:#4c5d61}
    p.f{color:#005c66;font-weight:700}figure{background:#dbe8e9;height:630px;display:flex;align-items:flex-end}img{width:100%}</style>
    <div><h1>Arash Salehpour, PhD</h1><p class="f">Federated learning, trustworthy AI and cybersecurity</p><p>University of Tabriz affiliation</p></div>
    <figure><img src="data:image/webp;base64,${photo}"></figure>`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(repo, "images/og-card.png") });
  await browser.close();
})();
