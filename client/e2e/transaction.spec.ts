import { test, expect } from "@playwright/test";

test.describe("Transaction", () => {
  test("should show transfer hero section", async ({ page }) => {
    await page.goto("/transaction");
    await expect(page.locator("text=Send Funds Instantly")).toBeVisible();
  });

  test("should show quick transfer form", async ({ page }) => {
    await page.goto("/transaction");
    await expect(page.locator("text=Quick Transfer")).toBeVisible();
    await expect(page.locator("input[placeholder='0.00']")).toBeVisible();
    await expect(page.locator("input[placeholder='0x...']")).toBeVisible();
  });

  test("send button should be disabled without inputs", async ({ page }) => {
    await page.goto("/transaction");
    const sendBtn = page.locator("button:has-text('Send')");
    await expect(sendBtn).toBeDisabled();
  });

  test("should open confirmation modal with valid inputs", async ({ page }) => {
    await page.goto("/transaction");
    await page.locator("input[placeholder='0.00']").fill("1000");
    await page.locator("input[placeholder='0x...']").fill("0xabc123def456");
    await page.click("button:has-text('Send')");
    await expect(page.locator("text=Confirm Transfer")).toBeVisible();
    await expect(page.locator("text=$1,000")).toBeVisible();
  });

  test("should close modal on backdrop click", async ({ page }) => {
    await page.goto("/transaction");
    await page.locator("input[placeholder='0.00']").fill("500");
    await page.locator("input[placeholder='0x...']").fill("0xabc123");
    await page.click("button:has-text('Send')");
    await expect(page.locator("text=Confirm Transfer")).toBeVisible();
    await page.locator(".fixed.inset-0 > .absolute.inset-0").click({ position: { x: 10, y: 10 } });
    await expect(page.locator("text=Confirm Transfer")).not.toBeVisible();
  });

  test("should show feature cards", async ({ page }) => {
    await page.goto("/transaction");
    await expect(page.locator("text=Secure")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Instant", exact: true })).toBeVisible();
    await expect(page.locator("text=Cross-chain")).toBeVisible();
    await expect(page.locator("text=Compliant")).toBeVisible();
  });
});
