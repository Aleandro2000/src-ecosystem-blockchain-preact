import { test, expect } from "@playwright/test";

test.describe("Dashboard", () => {
  test("should display stat cards", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Total Treasury")).toBeVisible();
    await expect(page.locator("text=24h Volume")).toBeVisible();
    await expect(page.getByText("Throughput", { exact: true })).toBeVisible();
    await expect(page.getByText("Pending", { exact: true })).toBeVisible();
  });

  test("should display transactions table", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Recent Transactions")).toBeVisible();
  });

  test("should filter transactions via search", async ({ page }) => {
    await page.goto("/");
    const searchInput = page.locator("input[placeholder='Search...']");
    await searchInput.fill("nonexistent-tx-id-xyz");
    await expect(page.locator("text=No transactions found")).toBeVisible();
  });

  test("should show throughput chart", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Throughput (24h)")).toBeVisible();
  });

  test("should show priority queue", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Priority Queue")).toBeVisible();
    await expect(page.locator("text=High Priority")).toBeVisible();
  });

  test("should have a refresh button", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Refresh Now")).toBeVisible();
  });
});
