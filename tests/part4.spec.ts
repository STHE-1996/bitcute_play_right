import { test, expect } from '@playwright/test';

test.describe('Part 4 - Special Automation Tests', () => {

  test('Form validation styling check', async ({ page }) => {
    await page.goto('http://qainterview.pythonanywhere.com');

    await page.fill('input[type="text"]', 'abc');
    await page.click('button[type="submit"]');

    const inputBorder = await page.locator('input').evaluate(el =>
      window.getComputedStyle(el).borderColor
    );

    expect(inputBorder).toBe('rgb(255, 0, 0)'); // adjust if needed
  });

  test('Factorial of 12', async ({ page }) => {
    await page.goto('http://qainterview.pythonanywhere.com');

    await page.fill('input[type="text"]', '12');
    await page.click('button[type="submit"]');

    await expect(page.locator('#resultDiv'))
      .toContainText('479001600');
  });

  test('Verify API request parameters', async ({ page }) => {

    await page.goto('http://qainterview.pythonanywhere.com');

    const [request] = await Promise.all([
      page.waitForRequest(req =>
        req.url().includes('/factorial') && req.method() === 'GET'
      ),
      page.fill('input[type="text"]', '6'),
      page.click('button[type="submit"]')
    ]);

    expect(request.url()).toContain('6');

    const headers = request.headers();
    expect(headers).toHaveProperty('user-agent');
  });

});