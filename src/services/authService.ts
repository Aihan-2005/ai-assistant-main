/**
 * Auth Service layer — clean abstraction above apiClient.
 * No tokens saved in localStorage — Access token kept in memory.
 */
import { apiClient } from "./apiClient";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  AuthUser,
} from "@/types/auth";

let accessToken: string | null = null; // نگهداری در حافظه (Runtime)

// Login — Refresh token از بک‌اند توی HttpOnly Cookie
export async function login(data: LoginRequest): Promise<void> {
  const res = await apiClient<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (res.success && res.token) {
    accessToken = res.token; // ذخیره فقط در مموری
  } else {
    throw new Error(res.message || "Login failed");
  }
}

// Register
export async function register(data: RegisterRequest): Promise<void> {
  const res = await apiClient<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!res.success) {
    throw new Error(res.message || "Register failed");
  }
}

// Get Current User — فقط از بک‌اند
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const user = await apiClient<AuthUser>("/auth/me", {
      method: "GET",
      headers: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {},
    });
    return user || null;
  } catch {
    return null;
  }
}

// Logout — فقط پاک کردن توکن مموری و درخواست بک‌اند برای حذف کوکی
export async function logout(): Promise<void> {
  accessToken = null;
  try {
    await apiClient("/auth/logout", { method: "POST" });
  } catch {
    /* silent */
  }
}
