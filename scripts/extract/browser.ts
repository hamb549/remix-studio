import { existsSync } from "node:fs";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";

export const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export const VIEWPORT = { width: 1440, height: 900 };
export const SCALE = 2;
export const NAV_TIMEOUT = 20_000;

/**
 * Some Linux images have no Chromium libraries. If a local sysroot exists
 * (see scripts/extract/README.md), point the loader at it before launch.
 */
function useLocalLibs(): void {
  if (process.env.LD_LIBRARY_PATH) return;
  const roots = ["/tmp/browserlibs", "/workspace/.browserlibs"];
  for (const root of roots) {
    const lib = `${root}/usr/lib/x86_64-linux-gnu`;
    if (existsSync(lib)) {
      process.env.LD_LIBRARY_PATH = lib;
      if (existsSync(`${root}/etc/fonts`)) {
        process.env.FONTCONFIG_FILE = `${root}/fonts.conf`;
      }
      return;
    }
  }
}

export type Session = {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  close: () => Promise<void>;
};

export async function openSession(): Promise<Session> {
  useLocalLibs();
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--disable-blink-features=AutomationControlled",
    ],
    ignoreDefaultArgs: ["--enable-automation"],
  });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: SCALE,
    userAgent: USER_AGENT,
    locale: "en-GB",
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  // tsx/esbuild adds a `__name` helper to named functions. Provide it inside
  // the page so page.evaluate callbacks work unchanged.
  await page.addInitScript("window.__name = function (fn) { return fn; };");
  await page.addInitScript("Object.defineProperty(navigator, 'webdriver', { get: () => undefined });");
  page.setDefaultTimeout(NAV_TIMEOUT);
  page.setDefaultNavigationTimeout(NAV_TIMEOUT);

  return {
    browser,
    context,
    page,
    close: async () => {
      await context.close().catch(() => {});
      await browser.close().catch(() => {});
    },
  };
}

/** Accept the default cookie choice if a common banner is present. Never more. */
export async function acceptCookies(page: Page): Promise<void> {
  const labels = [
    "Accept all",
    "Accept cookies",
    "Accept",
    "Allow all",
    "I agree",
    "Agree",
    "Got it",
    "OK",
  ];

  for (const label of labels) {
    const button = page.getByRole("button", { name: label, exact: false }).first();
    try {
      if (await button.isVisible({ timeout: 400 })) {
        await button.click({ timeout: 1500 });
        await page.waitForTimeout(400);
        return;
      }
    } catch {
      // No banner with this label; try the next one.
    }
  }
}
