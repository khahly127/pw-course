import { test } from '@playwright/test'

test.describe("Playwright selector demo tests", async () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://material.playwrightvn.com/03-playwright-selectors.html")
    })
    test("Get by role", async ({ page }) => {
        await page.getByRole('button', { name: 'Save Changes' }).click();
        await page.getByRole('link', { name: 'Home', exact: true }).click();
        const textInside = await page.getByRole('heading', { name: 'Main Title H1', level: 1 }).textContent();
        console.log(textInside);
        await page.getByRole('checkbox', { name: 'I agree to Terms of Service' }).click();
        await page.getByRole('checkbox', { name: 'Subscribe to Newsletter' }).click();
        await page.getByRole('radio', { name: 'PayPal' }).click();
        await page.getByRole('textbox', { name: 'Search products', exact: true }).fill("Hello");
        await page.getByRole('combobox', { name: 'Country selection' }).selectOption('Japan');
        const text = await page.getByRole('cell', { name: /john@/ }).textContent();
        console.log(text)
    })
    test("Get by text", async ({ page }) => {
        await page.getByText("HocTest.com").click();
        await page.getByText("HocTest", { exact: true }).click();
        await page.getByText("PlaywrightVN .Com").click();
        await page.getByText("PlaywrightVN", { exact: true }).click();
        await page.getByText("Log in").click();
        await page.getByText("Log me in").click();
    })
    test("Get by label", async ({ page }) => {
        await page.getByLabel("Full Name").fill("Pham Khanh Ly");
        await page.getByLabel("Password").last().fill("strongpassword");
    })
    test("Get by Placeholder", async ({ page }) => {
        await page.getByPlaceholder('Search products').fill("Tomato")
    })
    test("Get by AltText", async ({ page }) => {
        await page.getByAltText('Product 1 - Laptop').click()
    })
})