import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://profile-intelligence-tau.vercel.app").trim();

export interface User {
  id: string;
  username: string;
  role: string;
}

export async function getUser(): Promise<User | null> {
  const token = cookies().get("access_token")?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${BACKEND}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const { data } = await res.json();
    return data;
  } catch {
    return null;
  }
}

export async function requireAuth(): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}
