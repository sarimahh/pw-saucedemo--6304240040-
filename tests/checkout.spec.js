import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Manajemen keranjang belanja dan pengurutan produk', () => {
  test('tambah dua produk, hapus satu hingga badge 1, lalu hapus terakhir hingga badge tersembunyi', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('urutkan nama produk dari Z ke A (za)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.sortBy('za');

    const names = await inventoryPage.itemNames.allTextContents();
    const expectedZa = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expectedZa);
  });

  test('urutkan harga produk dari tertinggi ke terendah (hilo)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.sortBy('hilo');

    const priceTexts = await inventoryPage.itemPrices.allTextContents();
    const prices = priceTexts.map((price) => Number(price.replace(/[^0-9.]/g, '')));
    const expectedHilo = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expectedHilo);
  });
});