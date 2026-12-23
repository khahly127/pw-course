import { test } from "@playwright/test";

test.describe('Multiple tab', async () => {
    test('Handle multiple tab showed randomly', async ({ page }) => {
        const popupPromise = page.waitForEvent('popup'); // Đăng ký chờ trước, chưa await
        await page.goto('https://material.playwrightvn.com/021-page-random-open-new-page.html');
        const newPage = await popupPromise; // Chờ popup xuất hiện
        await newPage.getByRole('button', { name: 'Đăng Kí' }).click();
    })
})