import { expect, type Locator, type Page } from '@playwright/test';

export class ReportsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly exportCsvButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Workforce Reports', exact: true });
    this.exportCsvButton = page.getByRole('button', { name: 'Export CSV Report' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/reports');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
