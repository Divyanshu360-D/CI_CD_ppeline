import{ test, expect } from '@playwright/test';
import { selectDropdown } from './Utils/dropDown';
test('just testing', async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('[class*="oxd-input oxd-"]').first().fill('Admin')
    await page.locator('[class*="oxd-input oxd-"]').nth(1).fill('admin123')
    await page.locator('[class*="oxd-button oxd-"]').click()
    await page.locator('a[href*="/web/index.php/admin/"]').click({force: true})
    await page.locator('[class*="oxd-icon bi-plus oxd-button-icon"]').click({force: true})
    await page.locator('[class*="oxd-select-text oxd-select-text--active"]').first().click()
    await page.getByRole('option', { name: 'Admin' }).click();
    await page.locator('[class*="oxd-select-text oxd-select-text--active"]').last().click()
    await page.getByRole('option', { name: 'Enabled' }).click();
    const employeeName = `Employee_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
   await page.locator('[placeholder*="Type for hints..."]').fill(employeeName);
const username = `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

await page.locator('[class*="oxd-input-group oxd-input-field-bottom-space"] [class*="oxd-input oxd-input--active"]').nth(0).fill(username);





//     await selectDropdown(
//   page,
//   page.locator('[class*="oxd-icon bi-caret-down-fill oxd-select-text--arrow"]').nth(0),
//   'Admin'
//);
})