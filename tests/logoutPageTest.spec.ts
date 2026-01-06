import { test, expect } from '@playwright/test';
import { Login } from '../pages/loginPage';
import { Logout } from '../pages/logoutPage';

test.describe('Logout Page Tests', () => {
  let login: Login;
  let logout: Logout;

  test.beforeEach(async ({ page }) => {
    login = new Login(page);
    logout = new Logout(page);

    await login.getBrowser();
    await login.loginPageDetails('standard_user', 'secret_sauce');
  });

    test('Verify menu icon is visible on products page', async () => {
      const isMenuIconVisible = await logout.menuIconVisible();
      expect(isMenuIconVisible).toBe(true);
    });

    test('Verify menu icon is clickable', async () => {
      await logout.menuIcon();
      const isMenuListVisible = await logout.isMenuListVisible();
      expect(isMenuListVisible).toBe(true);
    });

    test('Verify close button is visible when menu is open', async () => {
      await logout.menuIcon();
    //   const isCloseButtonVisible = await logout.closeButton.isVisible();
    await expect(logout.closeButton).toBeVisible();
    });

    test('Verify menu closes after clicking close button', async () => {
      await logout.menuIcon();
      await expect(logout.closeButton).toBeVisible();
      await logout.closeMenu();
    //   const isMenuOpenAfter = await logout.isMenuListVisible();
      await expect(logout.closeButton).toBeHidden();
    });

    test('Verify all menu options are visible when menu is open', async () => {
      await logout.menuIcon();

      const isAllItemsVisible = await logout.allItems.isVisible();
      const isAboutVisible = await logout.about.isVisible();
      const isLogoutVisible = await logout.logout.isVisible();
      const isResetAppStateVisible = await logout.resetAppState.isVisible();

      expect(isAllItemsVisible).toBe(true);
      expect(isAboutVisible).toBe(true);
      expect(isLogoutVisible).toBe(true);
      expect(isResetAppStateVisible).toBe(true);
    });

    test('Verify menu closes after clicking all items', async () => {
      await logout.menuIcon();
      await logout.clickAllItems();

      const isMenuOpen = await logout.isMenuListVisible();
      expect(isMenuOpen).toBe(true);
    });

    test('Verify about link navigates to saucedemo about page', async () => {
      await logout.menuIcon();
      await logout.clickAbout();

      const url = logout.page.url();
      expect(url).toContain('https://saucelabs.com/');
    });

    test('Verify reset app state option is clickable', async ({ page }) => {
      const Product = require('../pages/productPage').Product;
      const product = new Product(page);
      await product.addProductToCart(0);

      let cartCount = await product.cartCount();
      expect(cartCount).toBe('1');

      await logout.menuIcon();
      await logout.clickResetAppState();

      const isCartEmpty = await product.isCartEmpty();
      expect(isCartEmpty).toBe(true);
    });

    test('Verify logout redirects to login page', async () => {
      const urlBefore = logout.page.url();
      expect(urlBefore).toContain('inventory.html');

      await logout.menuIcon();
      await logout.clickLogout();

      const urlAfter = logout.page.url();
      expect(urlAfter).toContain('https://www.saucedemo.com/');
    });

    test('Verify menu closes after logout', async () => {
      await logout.menuIcon();
      await logout.clickLogout();

      const isMenuOpen = await logout.isMenuListVisible();
      expect(isMenuOpen).toBe(false);
    });
});
