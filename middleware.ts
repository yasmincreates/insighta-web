import { NextRequest, NextResponse } from "next/server";

const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://profile-intelligence-tau.vercel.app").trim();
const PUBLIC = ["/login"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (PUBLIC.some((p) => pathname.startsWith(p))) return NextResponse.next();

  const accessToken = req.cookies.get("access_token")?.value;
  if (accessToken) return NextResponse.next();

  const refreshToken = req.cookies.get("refresh_token")?.value;
  if (refreshToken) {
    try {
      const r = await fetch(`${BACKEND}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });
      if (r.ok) {
        const body = await r.json();
        const res = NextResponse.next();
        res.cookies.set("access_token", body.access_token, {
          httpOnly: true,
          secure: true,
          sameSite: "lax",
          maxAge: 180,
          path: "/",
        });
        res.cookies.set("refresh_token", body.refresh_token, {
          httpOnly: true,
          secure: true,
          sameSite: "lax",
          maxAge: 300,
          path: "/",
        });
        return res;
      }
    } catch {}
  }

  return NextResponse.redirect(new URL("/login", req.url));
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|fonts).*)"],
};
