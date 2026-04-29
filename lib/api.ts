import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://profile-intelligence-tau.vercel.app").trim();

function authHeaders(): Record<string, string> {
  const token = cookies().get("access_token")?.value;
  return {
    "X-API-Version": "1",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function apiGet(path: string, params?: Record<string, string>) {
  const url = new URL(`${BACKEND}${path}`);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  const res = await fetch(url.toString(), {
    headers: authHeaders(),
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `HTTP ${res.status}`);
  }

  return res.json();
}

export async function apiPost(path: string, data: unknown) {
  const token = cookies().get("access_token")?.value;

  const res = await fetch(`${BACKEND}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Version": "1",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `HTTP ${res.status}`);
  }

  return res.json();
}
