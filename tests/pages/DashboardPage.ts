import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly title: Locator;
  readonly menuButton: Locator;
  readonly cartButton: Locator;
  readonly inventoryContainer: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.cartButton = page.locator('.shopping_cart_link');
    this.inventoryContainer = page.locator('#inventory_container');
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('.product_sort_container');
    this.logoutButton = page.locator('#logout_sidebar_link');
  }

  getTitle(): Locator {
    return this.title;
  }

  getMenuButton(): Locator {
    return this.menuButton;
  }

  getCartButton(): Locator {
    return this.cartButton;
  }

  getInventoryContainer(): Locator {
    return this.inventoryContainer;
  }

  getProductItems(): Locator {
    return this.productItems;
  }

  getSortDropdown(): Locator {
    return this.sortDropdown;
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutButton.click();
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.page.locator(`[data-test="add-to-cart-${productName.toLowerCase().replace(/ /g, '-')}"]`);
    await product.click();
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  async getCartItemCount(): Promise<string> {
    const cartBadge = this.page.locator('.shopping_cart_badge');
    return await cartBadge.textContent() || '0';
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.inventoryContainer.isVisible();
  }
}
