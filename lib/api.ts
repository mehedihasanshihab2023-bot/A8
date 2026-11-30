import type { ApiResponse } from "@/types";

export const API_BASE =
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "https://assinment-8-21e4.vercel.app";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  let payload: ApiResponse<T> | null = null;
  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError("The server returned an unexpected response.", response.status);
  }

  if (!response.ok || !payload.success) {
    throw new ApiError(
      payload.message || "Something went wrong. Please try again.",
      response.status,
    );
  }

  return payload.data;
}

/**
 * Browser-side request. It always uses the same-origin /api proxy so the
 * backend's HTTPOnly cookie is stored as a first-party cookie.
 */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`/api${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  return parseResponse<T>(response);
}

/** Server-side request used by Server Components. */
export async function serverRequest<T>(
  path: string,
  revalidate = 60,
): Promise<T> {
  const response = await fetch(`${API_BASE}/api${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate },
  });

  return parseResponse<T>(response);
}

export async function serverRequestSafe<T>(
  path: string,
  revalidate = 60,
): Promise<T | null> {
  try {
    return await serverRequest<T>(path, revalidate);
  } catch {
    return null;
  }
}

/** Server-side request that keeps the pagination envelope intact. */
export async function serverRequestEnvelope<T>(
  path: string,
  revalidate = 60,
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}/api${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate },
  });

  const payload = (await response.json()) as ApiResponse<T>;
  if (!response.ok || !payload.success) {
    throw new ApiError(
      payload.message || "Something went wrong. Please try again.",
      response.status,
    );
  }
  return payload;
}

export async function serverRequestEnvelopeSafe<T>(
  path: string,
  revalidate = 60,
): Promise<ApiResponse<T> | null> {
  try {
    return await serverRequestEnvelope<T>(path, revalidate);
  } catch {
    return null;
  }
}

export async function apiRequestWithMeta<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResponse<T>> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`/api${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  const payload = (await response.json()) as ApiResponse<T>;
  if (!response.ok || !payload.success) {
    throw new ApiError(
      payload.message || "Something went wrong. Please try again.",
      response.status,
    );
  }

  return payload;
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}
