import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

test("homepage loads with key sections and no console errors", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("./");
  await expect(page).toHaveTitle(/LedgerPilot/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Your business operations.");
  for (const id of ["workflow", "demo", "capabilities", "dashboard", "architecture", "security", "use-cases", "about", "early-access"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test("in-page links all resolve to an element", async ({ page }) => {
  await page.goto("./");
  const hrefs = await page.$$eval("a[href^='#']", (as) => as.map((a) => a.getAttribute("href") ?? ""));
  expect(hrefs.length).toBeGreaterThan(5);
  for (const h of new Set(hrefs)) {
    await expect(page.locator(h), `missing target ${h}`).toHaveCount(1);
  }
});

test("hero CTAs navigate to their sections", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("link", { name: "Explore the agent" }).click();
  await expect(page).toHaveURL(/#demo$/);
  await page.getByRole("link", { name: "See how it works" }).first().click();
  await expect(page).toHaveURL(/#workflow$/);
});

test("navigation works (desktop nav or mobile menu)", async ({ page, isMobile }) => {
  await page.goto("./");
  if (isMobile) {
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.locator("#mobile-menu").getByRole("link", { name: "Security" }).click();
    await expect(page.locator("#mobile-menu")).toBeHidden();
  } else {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Security" }).click();
  }
  await expect(page).toHaveURL(/#security$/);
});

test("workflow stages can be selected", async ({ page }) => {
  await page.goto("./#workflow");
  const verify = page.getByRole("button", { name: /Verify/ });
  await verify.click();
  await expect(verify).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#workflow-stage-panel")).toContainText("Stage 6 of 7");
  await page.getByRole("button", { name: "Next stage" }).click();
  await expect(page.locator("#workflow-stage-panel")).toContainText("Stage 7 of 7");
});

test("demo: purchase scenario reaches approval and completes when approved", async ({ page }) => {
  await page.goto("./#demo");
  await page.getByRole("button", { name: /Buy 500 office chairs/ }).click();
  const approve = page.getByRole("button", { name: "Approve purchase order" });
  await expect(approve).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("#demo")).toContainText("Kestrel Furnishings");
  await approve.click();
  await expect(page.locator("#demo")).toContainText("Purchase order approved and prepared for sending.", { timeout: 8_000 });
  await expect(page.locator("#demo")).toContainText("Simulation only");
});

test("demo: declining stops the run", async ({ page }) => {
  await page.goto("./#demo");
  await page.getByRole("button", { name: /Organize supplier invoices/ }).click();
  const decline = page.getByRole("button", { name: "Decline", exact: true });
  await expect(decline).toBeVisible({ timeout: 15_000 });
  await decline.click();
  await expect(page.locator("#demo")).toContainText("Payment batch declined. No invoices were scheduled.");
});

test("every demo scenario reaches its approval step", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#demo");
  for (const name of [/Review this month/, /Prepare tax documents/]) {
    await page.getByRole("button", { name }).click();
    await expect(page.getByRole("button", { name: "Decline", exact: true })).toBeVisible({ timeout: 5_000 });
  }
});

test("early access form validates and shows demo confirmation", async ({ page }) => {
  await page.goto("./#early-access");
  const form = page.locator("#early-access");
  await form.getByRole("button", { name: "Join the early access list" }).click();
  await expect(form.getByText("Enter your name.")).toBeVisible();
  await expect(form.getByText(/valid work email/)).toBeVisible();
  await form.getByLabel("Name", { exact: true }).fill("Dana Ortiz");
  await form.getByLabel("Work email").fill("dana@example.com");
  await form.getByLabel("Company", { exact: true }).fill("Harbor & Pine");
  await form.getByLabel("Company size").selectOption({ index: 2 });
  await form.getByRole("button", { name: "Join the early access list" }).click();
  await expect(form.getByRole("status")).toContainText("nothing was sent or stored");
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
