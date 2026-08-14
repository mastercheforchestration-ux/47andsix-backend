import puppeteer from "puppeteer";

async function runE2E() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const routes = [
    "/", "/pic", "/menu_builder", "/workflow",
    "/load_balancer", "/prep_timing", "/mise_en_place",
    "/service_flow", "/inventory"
  ];

  for (const route of routes) {
    await page.goto(`http://127.0.0.1:8000${route}`, { waitUntil: "networkidle2" });
    const title = await page.title();
    console.log(`✅ ${route} loaded: ${title}`);
  }

  await browser.close();
}

runE2E();
