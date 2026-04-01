 import { Page, Locator } from '@playwright/test';

export async function selectDropdown(
  page: Page,
  dropdownLocator: Locator,
  optionValue: string,
  optionLocator?: string
) {

  const tagName = await dropdownLocator.evaluate(el => el.tagName);

  if (tagName === 'SELECT') {
    await dropdownLocator.selectOption(optionValue);
  } else {
    await dropdownLocator.click();
    await page.locator(optionLocator ?? `text=${optionValue}`).click();
  }

}