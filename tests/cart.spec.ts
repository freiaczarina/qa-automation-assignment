import { test, expect } from '@playwright/test';

test('Verify if the user can add items to the cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');

    await page.click('#add-to-cart-sauce-labs-backpack');
    
    await expect(page.locator('[data-test="shopping-cart-badge"]'))
    .toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.inventory_item_name'))
  .toHaveText('Sauce Labs Backpack');

  });  

  test('Verify if the user can checkout successfully', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');

    await page.click('#add-to-cart-sauce-labs-backpack');
    
    await expect(page.locator('[data-test="shopping-cart-badge"]'))
    .toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.inventory_item_name'))
  .toHaveText('Sauce Labs Backpack');

    await page.click('#checkout');
    await expect(page).toHaveURL(/checkout-step-one/);
    await page.fill('#first-name', 'Test first name');
    await page.fill('#last-name', 'Test last name');
    await page.fill('#postal-code', '8000');
    await page.click('#continue');

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator('[data-test="inventory-item-name"]'))
    .toHaveText('Sauce Labs Backpack');

    await page.click('#finish');
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');


  });  
    