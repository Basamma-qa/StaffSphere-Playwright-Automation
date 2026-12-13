import { test, expect } from '../fixtures/test-fixtures';

test.describe('Employee directory', () => {
  test.beforeEach(async ({ authenticatedDashboard, employeeDirectoryPage }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeDirectoryPage.goto();
    await employeeDirectoryPage.expectLoaded();
  });

  test('shows the initial employee records and pagination controls', async ({
    employeeDirectoryPage,
    page,
  }) => {
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(5);
    await expect(page.getByText('5 Employees', { exact: true })).toBeVisible();
    await expect(employeeDirectoryPage.pageSizeSelect).toHaveValue('5');
    await expect(page.getByRole('button', { name: 'Prev' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  test('searches by a known employee name', async ({ employeeDirectoryPage }) => {
    await employeeDirectoryPage.search('Maya Lin');

    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1002')).toBeVisible();
    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1001')).toHaveCount(0);
  });

  test('shows an empty state when search has no matches', async ({
    employeeDirectoryPage,
    page,
  }) => {
    await employeeDirectoryPage.search('no-such-employee');

    await expect(page.getByRole('heading', { name: 'No Records Found' })).toBeVisible();
    await expect(page.getByText('No employees match your current search or filter criteria.'))
      .toBeVisible();
  });

  test('combines filters and clears them', async ({ employeeDirectoryPage, page }) => {
    await employeeDirectoryPage.departmentFilter.selectOption({ label: 'QA' });
    await employeeDirectoryPage.statusFilter.selectOption({ label: 'Active' });
    await employeeDirectoryPage.employmentTypeFilter.selectOption({ label: 'Permanent' });

    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1002')).toBeVisible();
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(1);

    await employeeDirectoryPage.clearFilters();

    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(5);
    await expect(employeeDirectoryPage.searchInput).toHaveValue('');
  });

  test('filters employees by department', async ({ employeeDirectoryPage, page }) => {
    await employeeDirectoryPage.departmentFilter.selectOption({ label: 'Marketing' });

    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1004')).toBeVisible();
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(1);
  });

  test('filters employees by status and employment type', async ({
    employeeDirectoryPage,
    page,
  }) => {
    await employeeDirectoryPage.statusFilter.selectOption({ label: 'Inactive' });
    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1004')).toBeVisible();
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(1);

    await employeeDirectoryPage.clearFilters();
    await employeeDirectoryPage.employmentTypeFilter.selectOption({ label: 'Intern' });
    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1005')).toBeVisible();
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(1);
  });

  test('changes the page size within the available record count', async ({
    employeeDirectoryPage,
    page,
  }) => {
    await employeeDirectoryPage.pageSizeSelect.selectOption('10');

    await expect(employeeDirectoryPage.pageSizeSelect).toHaveValue('10');
    await expect(page.getByText('Showing 1 to 5 of 5 employees')).toBeVisible();
  });
});
