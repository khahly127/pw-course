import { Page, test as base } from '@playwright/test'

const test = base.extend<{ dashboard1: Page }>({
    dashboard1: async ({ page }, use) => {
        // beforeEach
        console.log("login");

        // use
        await use(page);

        // afterEach
        console.log("Clean data")
    }
})

export { test }