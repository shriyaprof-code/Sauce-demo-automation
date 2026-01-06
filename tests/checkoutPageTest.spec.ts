import { test, expect } from '@playwright/test';
import { Login } from '../pages/loginPage';
import { Product } from '../pages/productPage';
import { CheckoutPage } from '../pages/checkoutPage';

test.describe('Checkout Page Tests', () => {
  let login: Login;
  let productPage: Product;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    login = new Login(page);
    productPage = new Product(page);
    checkoutPage = new CheckoutPage(page);

    await login.getBrowser();
    await login.loginPageDetails('standard_user', 'secret_sauce');

    await productPage.addProductToCart(0);
    await productPage.addProductToCart(1);

    await productPage.goToCart();
    await productPage.proceedToCheckout();
  });

    test('Verify checkout page heading is visible', async () => {
        const isHeadingVisible = await checkoutPage.isCheckoutHeadingVisible();
        expect(isHeadingVisible).toEqual(true);
    });

    test('Verify checkout form fields are visible', async () => {
      await expect(checkoutPage.firstNameInput).toBeVisible();
      await expect(checkoutPage.lastNameInput).toBeVisible();
      await expect(checkoutPage.postalCodeInput).toBeVisible();
    });

    test('Verify checkout & cancel buttons are visible', async () => {
      await expect(checkoutPage.continueButton).toBeVisible();
      await expect(checkoutPage.cancelButton).toBeVisible();
    });

    test('Verify cart items are displayed in checkout', async () => {
        const cartItemCount= await checkoutPage.getCartItemCount();
        expect(cartItemCount).toBeLessThanOrEqual(2);
    });

    test('Fill checkout form and Submit with valid data', async ({ page }) => {
      await checkoutPage.checkoutDetails('Jane', 'Smith', '54321');

      const url = page.url();
      expect(url).toContain('https://www.saucedemo.com/checkout-step-two.html');
    });

    test('Submit form with all fields empty', async () => {
      await checkoutPage.continueButton.click();

        const isFirstNameErrorVisible = await checkoutPage.isFirstNameErrorVisible();
      expect(isFirstNameErrorVisible).toEqual(true);
    });

    test('Submit form with empty first name', async () => {
      await checkoutPage.lastNameInput.fill('Smith');
      await checkoutPage.postalCodeInput.fill('12345');
      await checkoutPage.continueButton.click();

    const isFirstNameErrorVisible = await checkoutPage.isFirstNameErrorVisible();
      expect(isFirstNameErrorVisible).toEqual(true);

    });

    test('Submit form with empty last name', async () => {
      await checkoutPage.firstNameInput.fill('John');
      await checkoutPage.postalCodeInput.fill('12345');
      await checkoutPage.continueButton.click();

        const isLastNameErrorVisible = await checkoutPage.isLastNameErrorVisible();
      expect(isLastNameErrorVisible).toEqual(true);
    });

    test('Submit form with empty postal code', async () => {
      await checkoutPage.firstNameInput.fill('John');
      await checkoutPage.lastNameInput.fill('Smith');
      await checkoutPage.continueButton.click();

    const isPostalCodeErrorVisible = await checkoutPage.isPostalCodeErrorVisible();
      expect(isPostalCodeErrorVisible).toEqual(true);
    });

    test('Cancel button navigates back', async ({ page }) => {
      await checkoutPage.clickCancelButton();

      const url = page.url();
      expect(url).toContain('https://www.saucedemo.com/cart.html');
    });

    test('Verify continue button navigates to order summary page', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

      const url = page.url();
      expect(url).toContain('https://www.saucedemo.com/checkout-step-two.html');
    });

    test('Verify item total is visible after continue', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

      const itemTotal = await checkoutPage.getItemTotal();
      expect(itemTotal).toBeTruthy();
      expect(itemTotal).toContain('Item total: $');
    });

    test('Verify tax total is visible after continue', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

      const taxTotal = await checkoutPage.getTaxTotal();
      expect(taxTotal).toBeTruthy();
      expect(taxTotal).toContain('Tax: $');
    });

    test('Verify total price is visible after continue', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

      const totalPrice = await checkoutPage.getTotalPrice();
        expect(totalPrice).toBeTruthy();
        expect(totalPrice).toContain('Total: $');
        });

    test('verify item total and tax total equals total price', async({page})=>{
        await checkoutPage.checkoutDetails('John', 'Doe', '12345');

        const itemTotal= await checkoutPage.getItemTotal();
        const taxTotal= await checkoutPage.getTaxTotal();
        const totalPrice = await checkoutPage.getTotalPrice();

        const item = Number(itemTotal?.split('$')[1]);
        const tax = Number(taxTotal?.split('$')[1]);
        const total = Number(totalPrice?.split('$')[1]);
        expect(item + tax).toBe(total);
    })

    test('Verify cart items are shown in overview', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

    const cartItemCount = await checkoutPage.getCartItemCount();
      expect(cartItemCount).toBeLessThanOrEqual(2);
    });

    test('Complete full checkout process', async ({ page }) => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');

      let url = page.url();
      expect(url).toContain('checkout-step-two.html');

      await checkoutPage.clickFinishButton();

    const isCompleteHeadingVisible = await checkoutPage.isCheckoutCompleteHeadingVisible();
      expect(isCompleteHeadingVisible).toBe(true);

      url = page.url();
      expect(url).toContain('checkout-complete.html');
    });

    test('Verify checkout complete message', async ({ page }) => {
      await checkoutPage.checkoutDetails('Jane', 'Smith', '54321');
      await checkoutPage.clickFinishButton();

    const completeMessage = await checkoutPage.getCheckoutCompleteMessage();
      expect(completeMessage).toContain("Your order has been dispatched, and will arrive just as fast as the pony can get there!");
    });

    test('Back to home button works after checkout completion', async ({ page }) => {
      await checkoutPage.checkoutDetails('Test', 'User', '99999');
      await checkoutPage.clickFinishButton();

      await checkoutPage.clickBackHomeButton();

      const url = page.url();
      expect(url).toContain('https://www.saucedemo.com/inventory.html');
    });

    test('Verify payment information section exists after continue', async () => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');
      await expect(checkoutPage.paymentInformation).toBeVisible();
    });

    test('TC241: Verify shipping information section exists after continue', async () => {
      await checkoutPage.checkoutDetails('John', 'Doe', '12345');
      await expect(checkoutPage.shippingInformation).toBeVisible();
    });
});






