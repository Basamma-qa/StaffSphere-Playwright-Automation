import { expect, type Locator, type Page } from '@playwright/test';

export class DepartmentsPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Departments', exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/departments');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  departmentCard(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true }).locator('..');
  }
}
