import { Expect, test } from "@playwright/test";
import { LoginPage } from "../page/login-page";

test("Test-Pom", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = "student";
    const password = "password";

    await test.step("Navigate to Login Page and Login", async () => {
        await loginPage.navigateToLoginPgae();
        await loginPage.fillUsername(username);
        await loginPage.fillPassword(password);
        await loginPage.clickBtnLogin();

        // await loginPage.logIn(username, password)
    })
})