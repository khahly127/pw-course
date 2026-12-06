import { Page } from "@playwright/test";
import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
    xpathUserName = "#username";
    xpathPassWord = "#password";
    xpathBtnLogin = "#login";

    constructor(page: Page) {
        super(page)
    }

    async navigateToLoginPgae() {
        await this.navigateTo("url_login_in");
    }

    async fillUsername(username: string) {
        await this.page.locator(this.xpathUserName).fill(username)
    }

    async fillPassword(password: string) {
        await this.page.locator(this.xpathPassWord).fill(password)
    }

    async clickBtnLogin() {
        await this.page.locator(this.xpathBtnLogin).click()
    }

    async logIn(username: string, password: string) {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickBtnLogin()
    }
}