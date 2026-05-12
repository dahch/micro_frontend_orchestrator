/**
 * Login Feature — API
 * FSD Layer: features/login/api
 *
 * API calls related to authentication.
 * Currently a mock; replace with real API integration.
 */

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  expiresIn: number;
}

/**
 * Authenticate user with email/password.
 * TODO: Replace with real API call.
 */
export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
  // Simulated network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!credentials.email || credentials.password.length < 6) {
    throw new Error("Invalid credentials");
  }

  return {
    token: btoa(JSON.stringify({ email: credentials.email, exp: Date.now() + 3600000 })),
    expiresIn: 3600,
  };
}
