import {Page, Locator} from '@playwright/test';
export class Logout{
    readonly page:Page;
    readonly menu:Locator;
    readonly menuList: Locator;
    readonly closeButton: Locator;
    readonly allItems: Locator;
    readonly about: Locator;
    readonly logout: Locator;
    readonly resetAppState: Locator;

    constructor(page:Page){
        this.page=page;
        this.menu=page.locator("#react-burger-menu-btn");
        this.menuList=page.locator(".bm-menu");
        this.closeButton=page.getByRole('button', {name: "Close Menu"});
        this.allItems=page.locator('[data-test="inventory-sidebar-link"]');
        this.about=page.locator("#about_sidebar_link");
        this.logout=page.locator("#logout_sidebar_link");
        this.resetAppState=page.locator("#reset_sidebar_link");
    }

    async menuIconVisible(){
        return await this.menu.isVisible();
    }

    async menuIcon(){
        await this.menu.click();
    }

    async isMenuListVisible(){
        return await this.menuList.isVisible();
    }

    async closeMenu(){
        await this.closeButton.click();
    }

    async clickAllItems(){
        await this.allItems.click();
    }

    async clickAbout(){
        await this.about.click();
    }

    async clickLogout(){
        await this.logout.click();
    }

    async clickResetAppState(){
        await this.resetAppState.click();
    }
}