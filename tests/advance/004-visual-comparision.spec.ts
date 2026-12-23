import { test, expect } from '@playwright/test'

test("Visual Comparision", async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");
    await expect(page).toHaveScreenshot('homepgae.png')
})