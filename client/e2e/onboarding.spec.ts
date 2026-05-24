import { test, expect } from "@playwright/test";

test.describe("Onboarding", () => {
  test("should show step 1 by default", async ({ page }) => {
    await page.goto("/onboarding");
    await expect(page.locator("text=Company Information")).toBeVisible();
  });

  test("should show validation errors on empty submit", async ({ page }) => {
    await page.goto("/onboarding");
    await page.click("text=Continue");
    await expect(page.locator("text=Required").first()).toBeVisible();
  });

  test("should advance to step 2 with valid data", async ({ page }) => {
    await page.goto("/onboarding");
    await page.locator("input[placeholder*='company']").fill("Test Corp");
    await page.locator("input[placeholder*='registration']").fill("REG123");
    await page.locator("input[placeholder*='country']").fill("Romania");
    await page.locator("input[placeholder*='email']").fill("test@test.com");
    await page.click("text=Continue");
    await expect(page.locator("text=Verification Documents")).toBeVisible();
  });

  test("should navigate back from step 2", async ({ page }) => {
    await page.goto("/onboarding");
    await page.locator("input[placeholder*='company']").fill("Test Corp");
    await page.locator("input[placeholder*='registration']").fill("REG123");
    await page.locator("input[placeholder*='country']").fill("Romania");
    await page.locator("input[placeholder*='email']").fill("test@test.com");
    await page.click("text=Continue");
    await expect(page.locator("text=Verification Documents")).toBeVisible();
    await page.click("text=Back");
    await expect(page.locator("text=Company Information")).toBeVisible();
  });
});
