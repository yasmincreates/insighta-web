import { requireAuth } from "@/lib/auth";
import { logoutAction } from "@/app/actions";

export default async function AccountPage() {
  const user = await requireAuth();

  return (
    <div className="page">
      <h1>Account</h1>
      <div className="account-card">
        <div className="account-name">@{user.username}</div>
        <div className="account-meta">
          <span className={`badge badge-${user.role}`}>{user.role}</span>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="btn btn-danger">Sign out</button>
        </form>
      </div>
    </div>
  );
}
