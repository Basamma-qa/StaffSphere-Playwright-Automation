import { expect, type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly employeeStatistics: Locator;
  readonly viewEmployeesButton: Locator;
  readonly quickCreateButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.employeeStatistics = page.getByRole('region', { name: 'Employee Statistics' });
    this.viewEmployeesButton = page.getByRole('button', { name: 'View All Employees' });
    this.quickCreateButton = page.getByRole('button', { name: 'Quick Create Employee' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/dashboard');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.employeeStatistics).toBeVisible();
  }

  async openEmployeeDirectory(): Promise<void> {
    await this.viewEmployeesButton.click();
  }

  async quickCreateEmployee(): Promise<void> {
    await this.quickCreateButton.click();
  }
}
