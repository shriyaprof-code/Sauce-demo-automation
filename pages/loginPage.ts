import {Page, Locator} from '@playwright/test';
export class Login{
    readonly page:Page;
    readonly logo: Locator;
    readonly userName: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly errorMessageForUsername: Locator;
    readonly errorMessageForPassword: Locator;
    readonly errorMessageClosure: Locator;

constructor(page:Page){
    this.page= page;
    this.logo=page.locator(".login_logo");
    this.userName=page.locator("#user-name");
    this.password=page.locator("#password");
    this.loginButton=page.locator("#login-button");
    this.errorMessage= page.getByText('Epic sadface: Username and password do not match any user in this service', { exact: true });
    this.errorMessageForUsername= page.getByText('Epic sadface: Username is required', {exact: true});
    this.errorMessageForPassword= page.getByText('Epic sadface: Password is required', {exact: true});
    this.errorMessageClosure= page.locator("button[class='error-button'] svg path");
}

async getBrowser(){
    await this.page.goto("https://www.saucedemo.com/");
}

async validateLogo(){
    return await this.logo.isVisible();
}

async loginPageDetails(userName: string, password: string){
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
}

async isErrorMessageVisibile(){
    return await this.errorMessage.isVisible();
}

async isErrorMessageForUsernameVisible(){
    return await this.errorMessageForUsername.isVisible();
}

async isErrorMessageForPasswordVisible(){
    return await this.errorMessageForPassword.isVisible();
}

async closeErrorMessage(){
    await this.errorMessageClosure.click();
}
}
