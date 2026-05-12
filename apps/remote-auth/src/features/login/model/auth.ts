/**
 * Login Feature — Model
 * FSD Layer: features/login/model
 *
 * Business logic, state, and hooks for the login feature.
 * Currently using local state; can be extended with Zustand/Jotai.
 */

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: AuthUser | null;
}

export interface AuthUser {
  email: string;
  name?: string;
}

export const initialAuthState: AuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
};
