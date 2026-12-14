import { Page, test as base } from '@playwright/test'

const test = base.extend<{ dashboard: Page }>({
    dashboard: async ({ page }, use) => {
        // beforeEach
        console.log("login");

        // use
        await use(page);

        // afterEach
        console.log("Clean data")
    }
})

export { test }