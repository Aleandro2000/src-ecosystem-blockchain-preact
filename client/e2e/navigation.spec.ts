import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("should load the dashboard page by default", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Treasury Overview")).toBeVisible();
  });

  test("should navigate to onboarding page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=Onboarding");
    await expect(page).toHaveURL("/onboarding");
    await expect(page.locator("text=Business Onboarding")).toBeVisible();
  });

  test("should navigate to API Data page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=API Data");
    await expect(page).toHaveURL("/api");
    await expect(page.locator("text=Live Market Data")).toBeVisible();
  });

  test("should navigate to Transfer page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=Transfer");
    await expect(page).toHaveURL("/transaction");
    await expect(page.locator("text=Send Funds Instantly")).toBeVisible();
  });

  test("should redirect unknown routes to dashboard", async ({ page }) => {
    await page.goto("/unknown-route");
    await expect(page).toHaveURL("/");
    await expect(page.locator("text=Treasury Overview")).toBeVisible();
  });

  test("should show logo in sidebar", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("aside img[alt='Logo']")).toBeVisible();
  });

  test("should show Live badge in nav", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Live")).toBeVisible();
  });
});
