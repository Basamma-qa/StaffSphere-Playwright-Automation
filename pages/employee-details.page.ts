import { expect, type Locator, type Page } from '@playwright/test';

export class EmployeeDetailsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly backToDirectoryLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Employee Details' });
    this.editButton = page.getByRole('button', { name: 'Edit Employee' });
    this.deleteButton = page.getByRole('button', { name: 'Delete Employee' });
    this.backToDirectoryLink = page.getByRole('link', { name: 'Back to Employee Directory' });
  }

  async goto(employeeId: string): Promise<void> {
    await this.page.goto(`/employees/${encodeURIComponent(employeeId)}`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async edit(): Promise<void> {
    await this.editButton.click();
  }

  async requestDeletion(): Promise<void> {
    await this.deleteButton.click();
  }
}
