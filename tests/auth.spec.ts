import { test, expect } from '../fixtures/test-fixtures';
import { requireTestCredentials } from '../config/environment';

test.describe('Authentication', () => {
  test('shows the sign-in form', async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.expectLoaded();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.forgotPasswordButton).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
  });

  test('requires both email and password', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();

    await expect(page.getByTestId('login-email-error')).toBeVisible();
    await expect(page.getByTestId('login-password-error')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('toggles password visibility without changing the value', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.passwordInput.fill('example-password');

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await expect(loginPage.passwordInput).toHaveValue('example-password');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('reset clears entered values and Remember me', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.emailInput.fill('test@example.invalid');
    await loginPage.passwordInput.fill('example-password');
    await loginPage.rememberMeCheckbox.check();
    await loginPage.resetForm();

    await expect(loginPage.emailInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked();
  });

  test('opens and closes the simulated password-reset dialog', async ({ loginPage, page }) => {
    await loginPage.goto();
    const dialog = await loginPage.openForgotPassword();

    await expect(dialog.getByRole('textbox', { name: 'Email Address' })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Send Reset Link' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();
  });

  test('blocks a reset request with an empty email', async ({ loginPage }) => {
    await loginPage.goto();
    const dialog = await loginPage.openForgotPassword();
    const emailInput = dialog.getByRole('textbox', { name: 'Email Address' });

    await dialog.getByRole('button', { name: 'Send Reset Link' }).click();

    await expect(dialog.getByText('Email address is required.', { exact: true })).toBeVisible();
    await expect(dialog).toBeVisible();
  });

  test('rejects malformed email input without leaving the sign-in page', async ({
    loginPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.emailInput.fill('not-an-email');
    await loginPage.passwordInput.fill('example-password');
    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('rejects incorrect credentials with visible feedback', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.emailInput.fill('not-registered@example.invalid');
    await loginPage.passwordInput.fill('incorrect-password');
    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('alert').first()).toBeVisible();
  });

  test('signs in with approved environment credentials', async ({ authenticatedDashboard }) => {
    await expect(authenticatedDashboard.heading).toBeVisible();
  });

  test('Remember me selection is reflected in the profile', async ({
    loginPage,
    profilePage,
    page,
  }) => {
    const credentials = requireTestCredentials();
    await loginPage.goto();
    await loginPage.signIn(credentials.email, credentials.password, true);
    await profilePage.goto();

    await expect(page.getByText('Remember Me', { exact: true }).locator('..'))
      .toContainText('Enabled');
  });

  test('redirects unauthenticated users from protected routes', async ({ page, loginPage }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login$/);
    await loginPage.expectLoaded();
  });

  test('logout can be cancelled or confirmed', async ({
    appShell,
    authenticatedDashboard,
    loginPage,
    page,
  }) => {
    await expect(authenticatedDashboard.heading).toBeVisible();
    await appShell.startLogout();
    await appShell.cancelLogout();
    await expect(page).toHaveURL(/\/dashboard$/);

    await appShell.startLogout();
    await appShell.confirmLogout();
    await expect(page).toHaveURL(/\/login$/);
    await loginPage.expectLoaded();
  });
});
