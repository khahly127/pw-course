import { test } from '@playwright/test'

test.beforeEach(async () => {
    console.log("Login")
})

test.afterEach(async () => {
    console.log("Clean data")
})

test("Tag page", async () => {
    console.log("Click menu Tag Page");
    console.log("Verify title Tag Page")
})