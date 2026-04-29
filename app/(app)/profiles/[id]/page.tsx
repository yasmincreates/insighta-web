import Link from "next/link";
import { apiGet } from "@/lib/api";

export default async function ProfileDetailPage({ params }: { params: { id: string } }) {
  let profile: any = null;
  let error = "";

  try {
    const res = await apiGet(`/api/profiles/${params.id}`);
    profile = res.data;
  } catch (e: any) {
    error = e.message;
  }

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <Link href="/profiles" className="btn btn-secondary">← Back to Profiles</Link>
      </div>
      <h1>{profile?.name ?? "Profile"}</h1>

      {error && <div className="error">{error}</div>}

      {profile && (
        <div className="detail-grid">
          {[
            ["ID", profile.id],
            ["Name", profile.name],
            ["Gender", profile.gender],
            ["Gender Probability", profile.gender_probability],
            ["Age", profile.age],
            ["Age Group", profile.age_group],
            ["Country ID", profile.country_id],
            ["Country Name", profile.country_name ?? "—"],
            ["Country Probability", profile.country_probability],
            ["Created At", new Date(profile.created_at).toLocaleString()],
          ].map(([key, val]) => (
            <div className="detail-row" key={key}>
              <div className="detail-key">{key}</div>
              <div className="detail-val">{String(val ?? "—")}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
