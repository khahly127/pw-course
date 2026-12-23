import { test, expect } from '@playwright/test'

test('Handle dialog', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/03-xpath-todo-list.html");
    await page.getByPlaceholder("Enter a new task").fill("sleep");
    await page.getByRole('button', { name: 'Add Task' }).click();
    await page.once('dialog', async (dialog) => {
        await page.waitForTimeout(1000)
        await dialog.accept()
    })
    await page.getByRole('button', { name: 'Delete' }).click();
})