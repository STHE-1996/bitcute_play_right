import { test, expect } from '@playwright/test';
import { FactorialPage } from '../pages/factorialPage';

test.describe('Factorial App Tests', () => {

  test('Valid factorial calculation (5!)', async ({ page }) => {
    const factorialPage = new FactorialPage(page);

    await factorialPage.goto();
    await factorialPage.enterNumber('5');
    await factorialPage.clickCalculate();

    const result = await factorialPage.getResult();
    expect(result).toContain('120');
  });

  test('Invalid input - letters', async ({ page }) => {
    const factorialPage = new FactorialPage(page);

    await factorialPage.goto();
    await factorialPage.enterNumber('abc');
    await factorialPage.clickCalculate();

    await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
  });

  test('Negative number input', async ({ page }) => {
    const factorialPage = new FactorialPage(page);

    await factorialPage.goto();
    await factorialPage.enterNumber('-5');
    await factorialPage.clickCalculate();

    await expect(page.locator('#resultDiv')).toContainText('Please enter a positive integer');
  });

});