import type { LoginPage } from '../pages/login.page';
import { requireTestCredentials } from '../config/environment';

export async function signInAsDemoAdministrator(loginPage: LoginPage): Promise<void> {
  const credentials = requireTestCredentials();
  await loginPage.goto();
  await loginPage.signIn(credentials.email, credentials.password);
}
