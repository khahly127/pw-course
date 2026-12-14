import { test } from '@playwright/test'

test.beforeEach(async () => {
    console.log("Login")
})

test.afterEach(async () => {
    console.log("Clean data")
})

test("Post page", async () => {
    console.log("Click menu Post Page");
    console.log("Verify title Post Page")
})