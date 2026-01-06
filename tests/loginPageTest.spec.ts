import { test, expect } from '@playwright/test';
import { Login } from '../pages/loginPage';

test.describe('Login Page Tests', () => {
  let loginPage: Login;

  test.beforeEach(async ({ page }) => {
    loginPage = new Login(page);
    await loginPage.getBrowser();
  });

  test('Login with valid credentials', async () => {
    await loginPage.loginPageDetails('standard_user', 'secret_sauce');
  });

  test('Login with invalid username and password', async () => {
    await loginPage.loginPageDetails('invalid_user', 'invalid_password');
    const isErrorVisible = await loginPage.isErrorMessageVisibile();
    expect(isErrorVisible).toBe(true);
  });

  test('Login with empty username and valid password', async () => {
    await loginPage.loginPageDetails('', 'secret_sauce');
    const isErrorVisible = await loginPage.isErrorMessageForUsernameVisible();
    expect(isErrorVisible).toBe(true);
  });

  test('Login with valid username and empty password', async () => {
    await loginPage.loginPageDetails('standard_user', '');
    const isErrorVisible = await loginPage.isErrorMessageForPasswordVisible();
    expect(isErrorVisible).toBe(true);
  });

  test('Login again after closing error message', async () => {
    await loginPage.loginPageDetails('invalid_user', 'invalid_password');
    await loginPage.closeErrorMessage();
    const isErrorVisible = await loginPage.isErrorMessageVisibile();
    expect(isErrorVisible).toBe(false);

    await loginPage.loginPageDetails('standard_user', 'secret_sauce');
  });

  test('Verify username field can be cleared', async () => {
    await loginPage.userName.fill('test_user');
    await loginPage.userName.clear();
    const inputValue = await loginPage.userName.inputValue();
    expect(inputValue).toBe('');
  });

  test('Verify password field can be cleared', async () => {
    await loginPage.password.fill('test_password');
    await loginPage.password.clear();
    const inputValue = await loginPage.password.inputValue();
    expect(inputValue).toBe('');
  });

  test('Verify login button is clickable', async () => {
    const isLoginButtonEnabled = await loginPage.loginButton.isEnabled();
    expect(isLoginButtonEnabled).toBe(true);
  });

  test('Verify login button text', async () => {
    const buttonValue = await loginPage.loginButton.inputValue();
    expect(buttonValue.toUpperCase()).toBe('LOGIN');
  });

  test('Verify all login page elements are visible', async () => {
    const isLogoVisible = await loginPage.validateLogo();
    const isUsernameVisible = await loginPage.userName.isVisible();
    const isPasswordVisible = await loginPage.password.isVisible();
    const isLoginButtonVisible = await loginPage.loginButton.isVisible();

    expect(isLogoVisible).toBe(true);
    expect(isUsernameVisible).toBe(true);
    expect(isPasswordVisible).toBe(true);
    expect(isLoginButtonVisible).toBe(true);
  });
});