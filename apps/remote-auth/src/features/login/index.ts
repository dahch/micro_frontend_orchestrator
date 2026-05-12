/**
 * Login Feature — Public API
 * FSD Layer: features/login
 *
 * Only export what other layers are allowed to consume.
 */
export { LoginForm } from "./ui/LoginForm";
export type { AuthState, AuthUser } from "./model/auth";
export { loginUser } from "./api/login";
export type { LoginCredentials, LoginResponse } from "./api/login";
