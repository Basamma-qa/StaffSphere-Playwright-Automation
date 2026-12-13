import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly resetButton: Locator;
  readonly forgotPasswordButton: Locator;
  readonly rememberMeCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email Address', exact: true });
    this.passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
    this.forgotPasswordButton = page.getByRole('button', { name: 'Forgot password?' });
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: 'Remember me' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async expectLoaded(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { name: 'Sign in to your account' }),
    ).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async signIn(email: string, password: string, rememberMe = false): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (rememberMe) {
      await this.rememberMeCheckbox.check();
    }
    await this.loginButton.click();
    await this.page.waitForURL(/\/dashboard$/);
  }

  async openForgotPassword(): Promise<Locator> {
    await this.forgotPasswordButton.click();
    const dialog = this.page.getByRole('dialog', { name: 'Forgot Password' });
    await expect(dialog).toBeVisible();
    return dialog;
  }

  async togglePasswordVisibility(): Promise<void> {
    const showPasswordButton = this.page.getByRole('button', { name: 'Show password' });
    if (await showPasswordButton.isVisible()) {
      await showPasswordButton.click();
      return;
    }

    await this.page.getByRole('button', { name: 'Hide password' }).click();
  }

  async resetForm(): Promise<void> {
    await this.resetButton.click();
  }
}
