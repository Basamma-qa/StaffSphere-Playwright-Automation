import { expect, type Locator, type Page } from '@playwright/test';

export type MainNavigationItem =
  | 'Dashboard'
  | 'Employees'
  | 'Add Employee'
  | 'Department'
  | 'Reports'
  | 'My Profile'
  | 'Settings';

export class AppShellPage {
  readonly page: Page;
  readonly notificationsButton: Locator;
  readonly accountMenuButton: Locator;
  readonly mobileNavigationButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.notificationsButton = page.getByRole('button', { name: 'Notifications' });
    this.accountMenuButton = page.getByTestId('profile-menu-button');
    this.mobileNavigationButton = page.getByTestId('sidebar-toggle');
  }

  async navigateTo(item: MainNavigationItem): Promise<void> {
    await this.page.getByRole('link', { name: item, exact: true }).first().click();
  }

  async openNotifications(): Promise<void> {
    await this.notificationsButton.click();
    await expect(this.page.getByRole('heading', { name: 'Notifications' })).toBeVisible();
  }

  async openAccountMenu(): Promise<void> {
    await this.accountMenuButton.click();
  }

  async openMobileNavigation(): Promise<void> {
    await this.mobileNavigationButton.click();
    await expect(
      this.page.getByRole('dialog', { name: 'Mobile Navigation Menu' }),
    ).toBeVisible();
  }

  async startLogout(): Promise<void> {
    const desktopSidebar = this.page.getByRole('complementary', {
      name: 'Primary Sidebar Navigation',
    });

    if (await desktopSidebar.isVisible()) {
      await desktopSidebar.getByRole('button', { name: 'Logout' }).click();
    } else {
      await this.openMobileNavigation();
      await this.page
        .getByRole('dialog', { name: 'Mobile Navigation Menu' })
        .getByRole('button', { name: 'Logout' })
        .click();
    }
    await expect(this.page.getByRole('dialog', { name: 'Confirm Logout' })).toBeVisible();
  }

  async confirmLogout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Confirm Logout' }).click();
  }

  async cancelLogout(): Promise<void> {
    await this.page.getByRole('dialog', { name: 'Confirm Logout' })
      .getByRole('button', { name: 'Cancel' })
      .click();
  }
}
