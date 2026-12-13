import 'dotenv/config';

const defaultBaseUrl = 'https://staffsphere-three.vercel.app';

export const environment = {
  baseUrl: process.env.STAFFSPHERE_BASE_URL?.trim() || defaultBaseUrl,
};

export interface TestCredentials {
  email: string;
  password: string;
}

export function requireTestCredentials(): TestCredentials {
  const email = process.env.STAFFSPHERE_EMAIL?.trim();
  const password = process.env.STAFFSPHERE_PASSWORD;
  const missing: string[] = [];

  if (!email) {
    missing.push('STAFFSPHERE_EMAIL');
  }
  if (!password) {
    missing.push('STAFFSPHERE_PASSWORD');
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required authentication environment variable(s): ${missing.join(', ')}. ` +
        'Set them in a local .env file or your CI secret store.',
    );
  }
  if (!email || !password) {
    throw new Error('Authentication environment variables were not provided.');
  }

  return { email, password };
}
