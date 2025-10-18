/**
 * Auth Service layer — clean abstraction above apiClient.
 * Keeps endpoints centralized and easily reusable.
 */

import { apiClient } from "./apiClient";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  AuthUser,
} from "@/types/auth";

/**
 * Calls POST /api/auth/login
 */
export async function login(data: LoginRequest): Promise<LoginResponse> {
  return apiClient<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Calls POST /api/auth/register
 */
export async function register(
  data: RegisterRequest
): Promise<RegisterResponse> {
  return apiClient<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Extracts user information from stored JWT.
 * Returns `AuthUser | null` instead of `any`.
 */
export function getCurrentUser(): AuthUser | null {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    // Decode base64 payload part of JWT
    const base64Payload = token.split(".")[1];
    const jsonPayload = JSON.parse(atob(base64Payload));

    // Try to infer user data if embedded in payload
    const { user } = jsonPayload as { user?: AuthUser };
    return user ?? null;
  } catch (error) {
    console.warn("Failed to parse token:", error);
    return null;
  }
}

/**
 * Logout helper — clears stored JWT and redirects to login.
 */
export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    window.location.href = "/";
  }
}
