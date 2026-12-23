import { test, expect } from '@playwright/test';

test.describe('Handle dialog', () => {
    test('Interact with dialog', async ({ page }) => {
        const xpath = () => ({
            greetingMessage: '//p[text()="Xin chào các bạn, chúng mình là Playwright VN"]',
        });

        page.on('dialog', async (dialog) => {
            await dialog.accept();
        });

        await test.step('Vào material playwright', async () => {
            await page.goto('https://material.playwrightvn.com/025-page-with-random-dialog.html');
        });

        await test.step('Kiểm tra thông báo sau khi accept dialog', async () => {
            await expect(page.locator(xpath().greetingMessage)).toBeVisible({ timeout: 15000 });
        });
    });
});
