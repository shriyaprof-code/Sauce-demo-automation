import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutHeading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly errorMessageFirstName: Locator;
  readonly errorMessageLastName: Locator;
  readonly errorMessagePostalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;
  readonly checkoutCompleteHeading: Locator;
  readonly checkoutCompleteMessage: Locator;
  readonly cartItems: Locator;
  readonly itemTotal: Locator;
  readonly taxTotal: Locator;
  readonly totalPrice: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutHeading = page.getByText('Checkout: Your Information', { exact: true });
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.errorMessageFirstName = page.getByText('Error: First Name is required', { exact: true });
    this.errorMessageLastName = page.getByText('Error: Last Name is required', { exact: true });
    this.errorMessagePostalCode = page.getByText('Error: Postal Code is required', { exact: true });
    this.continueButton = page.locator('#continue');
    this.cancelButton = page.locator('#cancel');
    this.finishButton = page.locator('#finish');
    this.backHomeButton = page.locator('#back-to-products');
    this.checkoutCompleteHeading = page.getByText('Checkout: Complete!', { exact: true });
    this.checkoutCompleteMessage = page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!', { exact: true });
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
    this.taxTotal = page.locator('[data-test="tax-label"]');
    this.totalPrice = page.locator('[data-test="total-label"]');
    this.paymentInformation = page.getByText('Payment Information:', { exact: true });
    this.shippingInformation = page.getByText('Shipping Information:', { exact: true });
  }

  async isCheckoutHeadingVisible() {
    return await this.checkoutHeading.isVisible();
  }

  async checkoutDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();

  }

  async isFirstNameErrorVisible() {
    return await this.errorMessageFirstName.isVisible();
  }

  async isLastNameErrorVisible() {
    return await this.errorMessageLastName.isVisible();
  }

  async isPostalCodeErrorVisible() {
    return await this.errorMessagePostalCode.isVisible();
  }

  async clickCancelButton() {
    await this.cancelButton.click();
  }

  async getItemTotal() {
    return await this.itemTotal.textContent();
  }

  async getTaxTotal() {
    return await this.taxTotal.textContent();
  }

  async getTotalPrice() {
    return await this.totalPrice.textContent();
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async clickFinishButton() {
    await this.finishButton.click();
  }

  async isCheckoutCompleteHeadingVisible() {
    return await this.checkoutCompleteHeading.isVisible();
  }

  async getCheckoutCompleteMessage() {
    return await this.checkoutCompleteMessage.textContent();
  }

  async clickBackHomeButton() {
    await this.backHomeButton.click();
  }

  async isPaymentInformationVisible() {
    return await this.paymentInformation.isVisible();
  }

  async isShippingInformationVisible() {
    return await this.shippingInformation.isVisible();
  }
} 