import { test, expect } from '../fixtures/test-fixtures';

test.describe('Dashboard', () => {
  test('shows workforce metrics and navigates to the employee directory', async ({
    authenticatedDashboard,
    page,
  }) => {
    await expect(authenticatedDashboard.employeeStatistics).toBeVisible();
    await expect(page.getByText('Total Employees', { exact: true })).toBeVisible();
    await expect(page.getByText('Active Employees', { exact: true })).toBeVisible();
    await expect(page.getByText('Inactive Employees', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'View Directory' })).toHaveAttribute(
      'href',
      '/employees',
    );

    await authenticatedDashboard.openEmployeeDirectory();
    await expect(page).toHaveURL(/\/employees$/);
    await expect(page.getByRole('heading', { name: 'Employee Directory' })).toBeVisible();
  });

  test('quick create opens the add-employee form without saving a record', async ({
    authenticatedDashboard,
    employeeFormPage,
  }) => {
    await authenticatedDashboard.quickCreateEmployee();

    await employeeFormPage.expectLoaded();
    await expect(employeeFormPage.submitButton).toBeVisible();
  });
});
