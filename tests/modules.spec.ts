import { test, expect } from '../fixtures/test-fixtures';
import { requireTestCredentials } from '../config/environment';
import { createEmployeeData } from '../test-data/employee.factory';

const departments = [
  'QA',
  'Development',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Administration',
  'IT Support',
];

test.describe('StaffSphere modules', () => {
  test('shows department cards for all configured departments', async ({
    authenticatedDashboard,
    departmentsPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await departmentsPage.goto();
    await departmentsPage.expectLoaded();

    for (const department of departments) {
      await expect(page.getByRole('heading', { name: department, exact: true })).toBeVisible();
    }
    await expect(page.getByText('Avg. Salary: $115,000')).toBeVisible();
  });

  test('department directory link opens the employee directory', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    page,
    departmentsPage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await departmentsPage.goto();
    await page.getByRole('link', { name: 'View in Directory' }).first().click();

    await expect(page).toHaveURL(/\/employees$/);
    await employeeDirectoryPage.expectLoaded();
  });

  test('shows report totals and department compensation summaries', async ({
    authenticatedDashboard,
    page,
    reportsPage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await reportsPage.goto();
    await reportsPage.expectLoaded();

    await expect(page.getByText('Total Headcount').locator('..')).toContainText('5');
    await expect(page.getByText('4 Active / 1 Inactive')).toBeVisible();
    await expect(page.getByText('$399,000', { exact: true })).toBeVisible();
    await expect(page.getByText('$79,800', { exact: true })).toBeVisible();
    await expect(page.getByText('3 (60%)')).toBeVisible();
    await expect(page.getByText('1 (20%)').first()).toBeVisible();
  });

  test('exports a CSV report', async ({ authenticatedDashboard, reportsPage }) => {
    await authenticatedDashboard.expectLoaded();
    await reportsPage.goto();

    const [download] = await Promise.all([
      reportsPage.page.waitForEvent('download'),
      reportsPage.exportCsvButton.click(),
    ]);

    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    const stream = await download.createReadStream();
    expect(stream).not.toBeNull();
    let csv = '';
    for await (const chunk of stream!) {
      csv += chunk.toString();
    }
    expect(csv).toContain('EMP-1001');
    expect(csv).toContain('aarav.sharma@staffsphere.demo');
  });

  test('shows the current administrator session in My Profile', async ({
    authenticatedDashboard,
    page,
    profilePage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await profilePage.goto();

    const credentials = requireTestCredentials();
    await expect(
      page.getByRole('main').getByRole('heading', { name: 'HR Administrator', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('main').getByText(credentials.email, { exact: true }))
      .toBeVisible();
    await expect(page.getByText('Frontend Demo (localStorage)')).toBeVisible();
  });

  test('shows demo data settings and reset control', async ({
    authenticatedDashboard,
    page,
    settingsPage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await settingsPage.goto();

    await expect(settingsPage.resetDemoDataButton).toBeVisible();
    await expect(page.getByText(/Currently storing 5 employee records/)).toBeVisible();
    await expect(page.getByText('No external API server or database is connected.'))
      .toBeVisible();
  });

  test('reset demo data restores the initial records in the isolated test context', async ({
    authenticatedDashboard,
    employeeDirectoryPage,
    employeeFormPage,
    page,
    settingsPage,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await employeeFormPage.gotoCreate();
    await employeeFormPage.fill(createEmployeeData());
    await employeeFormPage.submit();
    await expect(page.getByText('6 Employees', { exact: true })).toBeVisible();

    await settingsPage.goto();
    await settingsPage.resetDemoDataButton.click();
    await page.getByRole('dialog', { name: 'Reset Demo Data' })
      .getByRole('button', { name: 'Confirm Reset' })
      .click();
    await expect(page.getByText(/Currently storing 5 employee records/)).toBeVisible();

    await employeeDirectoryPage.goto();
    await expect(page.locator('[data-testid^="employee-row-"]')).toHaveCount(5);
  });

  test('opens notifications and shows the demo notices', async ({
    appShell,
    authenticatedDashboard,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await appShell.openNotifications();

    await expect(page.getByText('Welcome to StaffSphere')).toBeVisible();
    await expect(page.getByText('QA Automation Ready')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Mark all read' })).toBeVisible();
  });

  test('marks notifications as read', async ({ appShell, authenticatedDashboard, page }) => {
    await authenticatedDashboard.expectLoaded();
    await appShell.openNotifications();
    await page.getByRole('button', { name: 'Mark all read' }).click();

    await expect(page.getByRole('button', { name: 'Mark all read' })).toHaveCount(0);
  });

  test('account menu links to profile and settings', async ({
    appShell,
    authenticatedDashboard,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await appShell.openAccountMenu();

    const accountMenu = page.getByRole('banner');
    await expect(accountMenu.getByRole('link', { name: 'My Profile', exact: true }))
      .toBeVisible();
    await expect(accountMenu.getByRole('link', { name: 'Settings', exact: true }))
      .toBeVisible();
  });

  test('mobile navigation opens and navigates to the directory', async ({
    appShell,
    authenticatedDashboard,
    employeeDirectoryPage,
    page,
  }) => {
    await authenticatedDashboard.expectLoaded();
    await page.setViewportSize({ width: 390, height: 844 });
    await appShell.openMobileNavigation();
    await appShell.navigateTo('Employees');

    await expect(page).toHaveURL(/\/employees$/);
    await employeeDirectoryPage.expectLoaded();
  });

  test('desktop sidebar can be collapsed and expanded', async ({
    authenticatedDashboard,
    page,
  }) => {
    test.skip(test.info().project.name.startsWith('Mobile'), 'Desktop sidebar is not shown on mobile');
    await authenticatedDashboard.expectLoaded();

    await page.getByRole('button', { name: 'Collapse sidebar' }).click();
    await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible();
    await page.getByRole('button', { name: 'Expand sidebar' }).click();
    await expect(page.getByRole('button', { name: 'Collapse sidebar' })).toBeVisible();
  });
});
