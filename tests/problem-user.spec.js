import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

const users = ['standard_user', 'problem_user'];

for (const username of users) {
  test.describe(`Skenario checkout (${username})`, () => {
    test('login, urutkan harga termurah (lohi), dan isi form checkout sampai Overview', async ({ page }) => {
      if (username === 'problem_user') {
        // Alasan test.fail(): pada akun problem_user terdapat bug bawaan aplikasi,
        // yaitu fitur sort harga (lohi) gagal mengurutkan harga secara menaik
        // (dan pada tahap checkout input Last Name juga bermasalah).
        // Assertion tidak diubah agar kegagalan asli tetap terekam sebagai expected failure.
        test.fail(true, 'Bug pada problem_user: fitur sort harga (lohi) tidak mengurutkan produk secara menaik');
      }

      const loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      // 1. Login lewat LoginPage (bukan fixture loggedIn)
      await loginPage.goto();
      await loginPage.login(username, 'secret_sauce');
      await expect(inventoryPage.title).toHaveText('Products');

      // 2. Urutkan harga dari termurah (lohi) dan cek urutan menaik
      await inventoryPage.sortBy('lohi');
      const priceTexts = await inventoryPage.itemPrices.allTextContents();
      const prices = priceTexts.map((p) => Number(p.replace(/[^0-9.]/g, '')));
      const expectedLohi = [...prices].sort((a, b) => a - b);
      expect(prices).toEqual(expectedLohi);

      // 3. Tambah produk, buka keranjang, dan mulai checkout
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await expect(inventoryPage.cartBadge).toHaveText('1');
      await inventoryPage.openCart();
      await page.getByTestId('checkout').click();

      // 4. Isi form checkout sampai halaman Overview
      await page.getByTestId('firstName').fill('Sarimah');
      await page.getByTestId('lastName').fill('Putri');
      await page.getByTestId('postalCode').fill('28711');
      await page.getByTestId('continue').click();

      // 5. Pastikan berada di halaman Overview (jangan ubah assertion agar lulus)
      await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    });
  });
}
