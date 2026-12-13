import { expect, type Locator, type Page } from '@playwright/test';

export class EmployeeDirectoryPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly departmentFilter: Locator;
  readonly statusFilter: Locator;
  readonly employmentTypeFilter: Locator;
  readonly pageSizeSelect: Locator;
  readonly clearFiltersButton: Locator;
  readonly addEmployeeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Employee Directory' });
    this.searchInput = page.getByRole('searchbox', { name: 'Search Employee' });
    this.departmentFilter = page.getByRole('combobox', { name: 'Department', exact: true });
    this.statusFilter = page.getByRole('combobox', { name: 'Employment Status', exact: true });
    this.employmentTypeFilter = page.getByRole('combobox', {
      name: 'Employment Type',
      exact: true,
    });
    this.pageSizeSelect = page.getByRole('combobox', { name: 'Records per page:' });
    this.clearFiltersButton = page.getByRole('button', { name: 'Clear Filters' }).first();
    this.addEmployeeButton = page.getByRole('button', { name: 'Add Employee' }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/employees');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  rowForEmployeeId(employeeId: string): Locator {
    return this.page.getByTestId(`employee-row-${employeeId}`);
  }

  async openEmployee(employeeId: string, employeeName: string): Promise<void> {
    await this.rowForEmployeeId(employeeId)
      .getByRole('link', { name: employeeName, exact: true })
      .click();
  }

  async editEmployee(employeeId: string): Promise<void> {
    await this.rowForEmployeeId(employeeId).getByTestId('edit-employee').click();
  }

  async requestEmployeeDeletion(employeeId: string): Promise<void> {
    await this.rowForEmployeeId(employeeId).getByTestId('delete-employee').click();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async clearFilters(): Promise<void> {
    await this.clearFiltersButton.click();
  }
}
