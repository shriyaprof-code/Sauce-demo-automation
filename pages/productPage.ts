import {Page, Locator} from '@playwright/test';
export class Product{
    readonly page: Page;
    readonly productIcon: Locator;
    readonly filterIcon: Locator;
    readonly addToCart: Locator;
    readonly removeIcon: Locator;
    readonly productName: Locator;
    readonly productImage:Locator;
    readonly productImageOnClick: Locator;
    readonly productPrice: Locator;
    readonly cartIcon: Locator;
    readonly productDescription: Locator;
    readonly cartValue: Locator;
    readonly continueShopping: Locator;
    readonly yourCartIcon: Locator;
    readonly checkout: Locator;   
    readonly backToProducts: Locator;

    constructor(page:Page){
        this.page=page;
        this.productIcon= page.getByText('Products', { exact: true });
        this.filterIcon= page.locator('[data-test="product-sort-container"]');
        this.addToCart= page.getByRole('button', {name:"Add to cart"});
        this.removeIcon= page.getByRole('button', {name:"Remove"});
        this.productName= page.locator('[data-test="inventory-item-name"]');
        this.productImage= page.locator('.inventory_item_img');
        this.productImageOnClick= page.locator(".inventory_details_img_container");
        this.productPrice= page.locator('[data-test="inventory-item-price"]');
        this.cartIcon= page.locator('[data-test="shopping-cart-link"]');
        this.productDescription= page.locator('[data-test="inventory-item-desc"]');
        this.cartValue= page.locator(".shopping_cart_badge");
        this.continueShopping= page.locator("#continue-shopping");
        this.yourCartIcon= page.getByText('Your Cart', { exact: true });
        this.checkout= page.locator('#checkout');
        this.backToProducts= page.locator("#back-to-products");
    }   

    async isProductIconVisible(){
        return await this.productIcon.isVisible();
    }

    async filterIconFucntionality(sortOption: string){
        await this.filterIcon.click();
        await this.filterIcon.selectOption(sortOption);
    }

    async isProductNameVisible(){
        const count= await this.productName.count();
        for(let i=0;i<count;i++){
            await this.productName.nth(i).isVisible();
        }
        return true;
    }

    async productNameFunctionality(){
        const count= await this.productName.count();
        for(let i=0;i<count;i++){
            const textContentOuter = await this.productName.nth(i).innerText();
            await this.productName.nth(i).click();              
            const textContentinner = await this.productName.innerText();
            if (textContentOuter !== textContentinner){
                return false;
            }
            await this.backToProducts.click();
            }   
            return true;
        }
    
    async productNameCount(index: number){
        await this.productName.nth(index).click();
        return this.productName.isVisible();
    }

    async isProductImageVisible(){
        const count= await this.productImage.count();
        for(let i=0;i<count;i++){
            await this.productImage.nth(i).isVisible();
        }
        return true;
    }

    async productImageFunctionality(index: number){
        await this.productImage.nth(index).click();
        return this.productImageOnClick.isVisible();
    }

    async isProductDescriptionVisible(){
       const count= await this.productDescription.count();
        for(let i=0;i<count;i++){
            await this.productDescription.nth(i).isVisible();
        }
        return true;
    }

    async productDescriptionContent(index: number){
       return await this.productDescription.nth(index).textContent();
    }

    async productPriceContent(index: number){
        return await this.productPrice.nth(index).textContent();
    }

    async isProductPriceVisible(){
        const count= await this.productPrice.count();
        for(let i=0;i<count;i++){
            await this.productPrice.nth(i).isVisible();
        }
        return true;
    }

    async addProductToCart(index: number) {
        await this.addToCart.nth(index).click();
    }
    async removeProduct(index: number) {
        await this.removeIcon.nth(index).click();
    }

    async cartCount() {
        return await this.cartValue.textContent();
    }

    async isCartEmpty() {
        return !(await this.cartValue.isVisible());
    }

    async goToCart() {
        await this.cartIcon.click();
    } 

    async isYourCartIconVisible(){
        return await this.yourCartIcon.isVisible();
    }

    async getProductCount() {
        return await this.productName.count();
    }

    async addMoreProductToCart(){
        await this.continueShopping.click();
    }
  
    async addAllProductsToCart(){
        
        for (let i = (await this.addToCart.count())-1; i >= 0; i-- ){
            
        await this.addToCart.nth(i).click();
        
        }
    }

    async removeAllProductsFromCart(){
        const count = await this.removeIcon.count();
        for (let i = 0; i < count; i++) {
        await this.removeIcon.nth(0).click();
        }
    }

    async proceedToCheckout(){
        await this.checkout.click();
    }

}
