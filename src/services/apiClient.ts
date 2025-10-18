/**
 * Global API client (Type-safe Fetch Wrapper)
 * Handles base URLs, headers, and errors consistently.
 */

export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Universal fetch client with full TypeScript typing
 * @param endpoint e.g. "/auth/login"
 * @param options Request options (method, headers, body)
 */
export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const fullUrl = `${BASE_URL}${endpoint}`;
  
  const response = await fetch(fullUrl, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  // Handle HTTP error responses
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Request failed: ${response.status} - ${errText}`);
  }

  try {
    return (await response.json()) as T;
  } catch (err) {
    throw new Error(`Invalid JSON from API at ${endpoint}`);
  }
}
