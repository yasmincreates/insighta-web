"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://profile-intelligence-tau.vercel.app").trim();

export async function logoutAction() {
  const refreshToken = cookies().get("refresh_token")?.value;
  if (refreshToken) {
    await fetch(`${BACKEND}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    }).catch(() => {});
  }
  cookies().delete("access_token");
  cookies().delete("refresh_token");
  redirect("/login");
}
