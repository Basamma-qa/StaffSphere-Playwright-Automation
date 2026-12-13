import { test as base, expect } from '@playwright/test';
import { AppShellPage } from '../pages/app-shell.page';
import { DashboardPage } from '../pages/dashboard.page';
import { DepartmentsPage } from '../pages/departments.page';
import { EmployeeDetailsPage } from '../pages/employee-details.page';
import { EmployeeDirectoryPage } from '../pages/employee-directory.page';
import { EmployeeFormPage } from '../pages/employee-form.page';
import { LoginPage } from '../pages/login.page';
import { ProfilePage } from '../pages/profile.page';
import { ReportsPage } from '../pages/reports.page';
import { SettingsPage } from '../pages/settings.page';
import { signInAsDemoAdministrator } from '../utils/auth';

type StaffSphereFixtures = {
  appShell: AppShellPage;
  dashboardPage: DashboardPage;
  departmentsPage: DepartmentsPage;
  employeeDetailsPage: EmployeeDetailsPage;
  employeeDirectoryPage: EmployeeDirectoryPage;
  employeeFormPage: EmployeeFormPage;
  loginPage: LoginPage;
  profilePage: ProfilePage;
  reportsPage: ReportsPage;
  settingsPage: SettingsPage;
  authenticatedDashboard: DashboardPage;
};

export const test = base.extend<StaffSphereFixtures>({
  appShell: async ({ page }, use) => {
    await use(new AppShellPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  departmentsPage: async ({ page }, use) => {
    await use(new DepartmentsPage(page));
  },
  employeeDetailsPage: async ({ page }, use) => {
    await use(new EmployeeDetailsPage(page));
  },
  employeeDirectoryPage: async ({ page }, use) => {
    await use(new EmployeeDirectoryPage(page));
  },
  employeeFormPage: async ({ page }, use) => {
    await use(new EmployeeFormPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  reportsPage: async ({ page }, use) => {
    await use(new ReportsPage(page));
  },
  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },
  authenticatedDashboard: async ({ loginPage, dashboardPage }, use) => {
    await signInAsDemoAdministrator(loginPage);
    await dashboardPage.expectLoaded();
    await use(dashboardPage);
  },
});

export { expect };
