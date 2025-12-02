import { test, expect } from "@playwright/test";

test("take screenshot of dashboard", async ({ page }) => {
  await page.goto("http://localhost:3000/");

  await expect(
    page.getByRole("heading", { name: "لوحة التحكم الرئيسية" })
  ).toBeVisible();

  await page.screenshot({ path: "/home/jules/verification/dashboard.png" });
});
