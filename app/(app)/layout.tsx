import Link from "next/link";
import { logoutAction } from "../actions";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav>
        <Link href="/dashboard" className="brand">Insighta</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/profiles">Profiles</Link>
        <Link href="/search">Search</Link>
        <div className="spacer" />
        <Link href="/account">Account</Link>
        <form action={logoutAction}>
          <button type="submit">Logout</button>
        </form>
      </nav>
      {children}
    </>
  );
}
