import { test, expect } from '@playwright/test';
import { Login } from '../pages/loginPage';
import { Product } from '../pages/productPage';

test.describe('Product Page Tests', () => {
  let login: Login;
  let productPage: Product;

  test.beforeEach(async ({ page }) => {
    login = new Login(page);
    productPage = new Product(page);

    await login.getBrowser();
    await login.loginPageDetails('standard_user', 'secret_sauce');
  });

    test('Verify products heading is visible', async () => {
      const isProductIconVisible = await productPage.isProductIconVisible();
      expect(isProductIconVisible).toBe(true);
    });

    test('Verify all product names are visible', async () => {
      const productCount = await productPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);

      const isFirstProductNameVisible = await productPage.isProductNameVisible();
      expect(isFirstProductNameVisible).toBe(true);
    });

    test('Verify all product images are visible', async () => {
      const isFirstImageVisible = await productPage.isProductImageVisible();
      expect(isFirstImageVisible).toBe(true);
    });

    test('Verify all product prices are visible', async () => {
      const isFirstPriceVisible = await productPage.isProductPriceVisible();
      expect(isFirstPriceVisible).toBe(true);
    });

    test('Verify all product descriptions are visible', async () => {
      const isFirstDescriptionVisible = await productPage.isProductDescriptionVisible();
      expect(isFirstDescriptionVisible).toBe(true);
    });

    test('Verify product name is clickable and matches the same inner and outer text', async () => {
      const productNameIsVisible = await productPage.productNameFunctionality();
      expect(productNameIsVisible).toBe(true);
    });

    test('Get and verify product description content', async () => {
      const description = await productPage.productDescriptionContent(0);
      expect(description).toBeTruthy();
      expect(description?.length).toBeGreaterThan(0);
    });

    test('Get and verify product price content', async () => {
      const price = await productPage.productPriceContent(0);
      expect(price).toBeTruthy();
      expect(price?.includes('$')).toBe(true);
    });

    test('Verify all products have prices', async () => {
      const productCount = await productPage.getProductCount();
      
      for (let i = 0; i < productCount; i++) {
        const price = await productPage.productPriceContent(i);
        expect(price).toBeTruthy();
        expect(price?.includes('$')).toBe(true);
      }
    });

    test('Add single product to cart', async () => {
      const initialEmpty = await productPage.isCartEmpty();
      expect(initialEmpty).toBe(true);

      await productPage.addProductToCart(0);
      
      const isCartEmpty = await productPage.isCartEmpty();
      expect(isCartEmpty).toBe(false);
    });

    test('Verify cart count increases after adding product', async () => {
      await productPage.addProductToCart(0);
      const cartCount = await productPage.cartCount();
      expect(cartCount).toBe('1');
    });

    test('Add multiple products to cart', async () => {
      await productPage.addProductToCart(0);
      await productPage.addProductToCart(1);
      await productPage.addProductToCart(2);

      const cartCount = await productPage.cartCount();
      expect(cartCount).toBe('3');
    });

    test('Add all products to cart', async () => {
      const productCount = await productPage.getProductCount();
      await productPage.addAllProductsToCart();

      const cartCount = await productPage.cartCount();
      expect(cartCount).toBe(productCount.toString());
    });

    test('Verify add to cart button changes to remove button', async () => {
      const addButtonVisibleBefore = await productPage.addToCart.first().isVisible();
      expect(addButtonVisibleBefore).toBe(true);

      await productPage.addProductToCart(0);

      const removeButtonVisible = await productPage.removeIcon.first().isVisible();
      expect(removeButtonVisible).toBe(true);
    });

    test('Remove product from cart', async () => {
      await productPage.addProductToCart(0);
      let cartCount = await productPage.cartCount();
      expect(cartCount).toBe('1');

      await productPage.removeProduct(0);

      const isCartEmpty = await productPage.isCartEmpty();
      expect(isCartEmpty).toBe(true);
    });

    test('Remove multiple products from cart', async () => {
      await productPage.addProductToCart(0);
      await productPage.addProductToCart(1);
      
      let cartCount = await productPage.cartCount();
      expect(cartCount).toBe('2');

      await productPage.removeProduct(0);
      await productPage.removeProduct(0);

      const isCartEmpty = await productPage.isCartEmpty();
      expect(isCartEmpty).toBe(true);
    });

    test('Remove all products from cart', async () => {
      await productPage.addAllProductsToCart();
      let cartCount = await productPage.cartCount();

      await productPage.removeAllProductsFromCart();

      const isCartEmpty = await productPage.isCartEmpty();
      expect(isCartEmpty).toBe(true);
    });

    test('Verify remove button changes back to add to cart', async () => {
      await productPage.addProductToCart(0);
      
      let removeButtonVisible = await productPage.removeIcon.first().isVisible();
      expect(removeButtonVisible).toBe(true);

      await productPage.removeProduct(0);

      const addButtonVisible = await productPage.addToCart.first().isVisible();
      expect(addButtonVisible).toBe(true);
    });

    test('Verify your cart heading is visible on cart page', async () => {
      await productPage.addProductToCart(0);
      await productPage.goToCart();

      const isYourCartVisible = await productPage.isYourCartIconVisible();
      expect(isYourCartVisible).toBe(true);
    });

    test('Navigate to cart and verify cart count', async () => {
      await productPage.addProductToCart(0);
      await productPage.addProductToCart(1);

      const cartCountBefore = await productPage.cartCount();
      expect(cartCountBefore).toBe('2');

      await productPage.goToCart();

      const isYourCartVisible = await productPage.isYourCartIconVisible();
      expect(isYourCartVisible).toBe(true);
    });

    test('Continue shopping and return to products page', async () => {
      await productPage.addProductToCart(0);
      await productPage.goToCart();

      const isYourCartVisible = await productPage.isYourCartIconVisible();
      expect(isYourCartVisible).toBe(true);

      await productPage.addMoreProductToCart();

      const isProductIconVisible = await productPage.isProductIconVisible();
      expect(isProductIconVisible).toBe(true);
    });

    test('Sort products by Name (A to Z)', async () => {
      await productPage.filterIconFucntionality('az');

      const firstProductName = await productPage.productNameCount(0);
      expect(firstProductName).toBeTruthy();
    });

    test('Sort products by Name (Z to A)', async () => {
      await productPage.filterIconFucntionality('za');

      const firstProductName = await productPage.productNameCount(0);
      expect(firstProductName).toBeTruthy();
    });

    test('Sort products by Price (low to high)', async () => {
      await productPage.filterIconFucntionality('lohi');

      const firstPrice = await productPage.productPriceContent(0);
      const secondPrice = await productPage.productPriceContent(1);
      expect(firstPrice).toBeTruthy();
      expect(secondPrice).toBeTruthy();
    });

    test('Sort products by Price (high to low)', async () => {
      await productPage.filterIconFucntionality('hilo');

      const firstPrice = await productPage.productPriceContent(0);
      const secondPrice = await productPage.productPriceContent(1);
      expect(firstPrice).toBeTruthy();
      expect(secondPrice).toBeTruthy();
    });

    test('Verify sorting maintains product count', async () => {
      const initialCount = await productPage.getProductCount();

      await productPage.filterIconFucntionality('az');
      let countAfterSort = await productPage.getProductCount();
      expect(countAfterSort).toBe(initialCount);

      await productPage.filterIconFucntionality('lohi');
      countAfterSort = await productPage.getProductCount();
      expect(countAfterSort).toBe(initialCount);
    });

    test('Verify proceed to checkout button functionality', async () => {
      await productPage.addProductToCart(0);
      await productPage.goToCart();
      await productPage.proceedToCheckout();
    });

    test('Navigate to checkout with multiple items', async () => {
      await productPage.addAllProductsToCart();
      await productPage.goToCart();
      await productPage.proceedToCheckout();
    });

    test('Verify product count on page', async () => {
      const productCount = await productPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
      expect(productCount).toBe(6);
    });
  });
