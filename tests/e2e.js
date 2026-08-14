import puppeteer from "puppeteer";

const routes = [
  "/", "/pic", "/class_menu", "/services", "/portfolio",
  "/ollama", "/menu_builder", "/workflow", "/load_balancer",
  "/prep_timing", "/mise_en_place", "/service_flow", "/inventory"
];

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  for (const r of routes) {
    await page.goto(`https://yourdomain.com${r}`, { waitUntil: "networkidle2" });
    console.log(`✔ Loaded: ${r}`);
  }

  await browser.close();
})();
