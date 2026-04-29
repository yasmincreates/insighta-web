const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://profile-intelligence-tau.vercel.app").trim();

export default function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Insighta</h1>
        <p>Profile Intelligence Platform</p>
        <a href={`${BACKEND}/auth/github`} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
          Continue with GitHub
        </a>
      </div>
    </div>
  );
}
