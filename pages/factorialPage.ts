import { Page } from '@playwright/test';

export class FactorialPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('http://qainterview.pythonanywhere.com');
  }

  async enterNumber(value: string) {
    await this.page.fill('input[type="text"]', value);
  }

  async clickCalculate() {
    await this.page.click('button[type="submit"]');
  }

  async getResult() {
    return await this.page.locator('#resultDiv').textContent();
  }
}