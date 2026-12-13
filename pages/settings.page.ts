import { expect, type Locator, type Page } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly resetDemoDataButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Settings', exact: true });
    this.resetDemoDataButton = page.getByRole('button', { name: 'Reset Demo Data' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/settings');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
