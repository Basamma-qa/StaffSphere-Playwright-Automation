import { test, expect } from '../fixtures/test-fixtures';
import { createEmployeeData } from '../test-data/employee.factory';

test.describe('Employee records', () => {
  test('shows complete employee details', async ({
    authenticatedDashboard,
    employeeDetailsPage,
    employeeDirectoryPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeDirectoryPage.goto();
    await employeeDirectoryPage.openEmployee('EMP-1001', 'Aarav Sharma');
    await employeeDetailsPage.expectLoaded();

    await expect(page.getByRole('heading', { name: 'Aarav Sharma' })).toBeVisible();
    await expect(page.getByText('aarav.sharma@staffsphere.demo')).toBeVisible();
    await expect(page.getByText('Senior Frontend Engineer', { exact: true })).toBeVisible();
    await expect(page.getByText('$115,000')).toBeVisible();
  });

  test('creates an employee and updates the directory and reports', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    employeeFormPage,
    page,
    reportsPage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    const employee = createEmployeeData();
    await employeeFormPage.fill(employee);
    await employeeFormPage.submit();

    await expect(page).toHaveURL(/\/employees$/);
    await expect(employeeDirectoryPage.rowForEmployeeId(employee.employeeId))
      .toContainText(employee.fullName);
    await expect(employeeDirectoryPage.rowForEmployeeId(employee.employeeId))
      .toContainText(employee.email);

    await employeeDirectoryPage.pageSizeSelect.selectOption('5');
    await expect(page.getByRole('button', { name: 'Next' })).toBeEnabled();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Page 2 of 2')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Prev' })).toBeEnabled();

    await reportsPage.goto();
    await expect(page.getByText('Total Headcount').locator('..')).toContainText('6');
  });

  test('keeps required fields mandatory on the create form', async ({
    authenticatedDashboard,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    await employeeFormPage.submit();

    await expect(page).toHaveURL(/\/employees\/create$/);
    await expect(employeeFormPage.employeeIdInput).toHaveAttribute('aria-required', 'true');
    await expect(employeeFormPage.fullNameInput).toHaveAttribute('aria-required', 'true');
    await expect(employeeFormPage.emailInput).toHaveAttribute('aria-required', 'true');
    await expect(employeeFormPage.mobileInput).toHaveAttribute('aria-required', 'true');
  });

  test('rejects a malformed employee email', async ({
    authenticatedDashboard,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    await employeeFormPage.fill(createEmployeeData({ email: 'not-an-email' }));
    await employeeFormPage.submit();

    await expect(page).toHaveURL(/\/employees\/create$/);
    await expect(employeeFormPage.emailInput).toHaveAttribute('aria-invalid', 'true');
  });

  test('enforces the documented mobile and salary boundaries', async ({
    authenticatedDashboard,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    const employee = createEmployeeData();
    await employeeFormPage.fill(employee);

    await employeeFormPage.mobileInput.fill('123456789');
    await employeeFormPage.submit();
    await expect(page).toHaveURL(/\/employees\/create$/);

    await employeeFormPage.mobileInput.fill('1234567890');
    await employeeFormPage.salaryInput.fill('0');
    await employeeFormPage.submit();
    await expect(page).toHaveURL(/\/employees\/create$/);

    await employeeFormPage.salaryInput.fill('-1');
    await employeeFormPage.submit();
    await expect(page).toHaveURL(/\/employees\/create$/);

    await employeeFormPage.salaryInput.fill('10000001');
    await employeeFormPage.submit();
    await expect(page).toHaveURL(/\/employees\/create$/);

    await employeeFormPage.salaryInput.fill('10000000');
    await employeeFormPage.submit();
    await expect(page).toHaveURL(/\/employees$/);
  });

  test('tracks the optional address character boundary', async ({
    authenticatedDashboard,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();

    await employeeFormPage.addressInput.fill('A'.repeat(250));
    await expect(page.getByText('250/250', { exact: true })).toBeVisible();

    await employeeFormPage.addressInput.fill('A'.repeat(251));
    const enteredAddress = await employeeFormPage.addressInput.inputValue();
    const counter = await page.getByText(/^\d+\/250$/).textContent();
    expect(counter).toBe(`${enteredAddress.length}/250`);
  });

  test('reset and cancel discard unsaved employee form values', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    await employeeFormPage.fill(createEmployeeData());
    await employeeFormPage.reset();

    await expect(employeeFormPage.employeeIdInput).toHaveValue('');
    await expect(employeeFormPage.fullNameInput).toHaveValue('');

    await employeeFormPage.fill(createEmployeeData());
    await employeeFormPage.cancel();
    await expect(page).toHaveURL(/\/employees$/);
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(5);
    await expect(employeeDirectoryPage.heading).toBeVisible();
  });

  test('updates an employee from the pre-populated edit form', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    employeeFormPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeDirectoryPage.goto();
    await employeeDirectoryPage.editEmployee('EMP-1001');
    await employeeFormPage.expectLoaded();
    await expect(employeeFormPage.fullNameInput).toHaveValue('Aarav Sharma');

    await employeeFormPage.fullNameInput.fill('Aarav Sharma QA Updated');
    await employeeFormPage.submit();

    await expect(page).toHaveURL(/\/employees$/);
    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1001'))
      .toContainText('Aarav Sharma QA Updated');
  });

  test('deleting an employee can be cancelled or confirmed', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeDirectoryPage.goto();
    await employeeDirectoryPage.requestEmployeeDeletion('EMP-1001');

    const dialog = page.getByRole('dialog', { name: 'Delete Employee' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1001')).toBeVisible();

    await employeeDirectoryPage.requestEmployeeDeletion('EMP-1001');
    await page.getByRole('dialog', { name: 'Delete Employee' })
      .getByRole('button', { name: 'Confirm Delete' })
      .click();

    await expect(employeeDirectoryPage.rowForEmployeeId('EMP-1001')).toHaveCount(0);
  });
});
