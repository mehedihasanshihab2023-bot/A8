import { cookies } from "next/headers";
import { API_BASE } from "@/lib/api";
import type { User } from "@/types";

/**
 * Resolves the signed-in user on the server from the HTTPOnly cookie.
 * Returning the user during the initial render means private routes never
 * flash a login redirect while a client-side request is still in flight.
 */
export async function getSessionUser(): Promise<User | null> {
  const token = (await cookies()).get("studiospace_token")?.value;
  if (!token) return null;

  try {
    const response = await fetch(`${API_BASE}/api/auth/me`, {
      headers: {
        Accept: "application/json",
        Cookie: `studiospace_token=${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data?: { user?: User };
    };

    return payload.success ? (payload.data?.user ?? null) : null;
  } catch {
    return null;
  }
}
