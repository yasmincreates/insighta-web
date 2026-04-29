import { apiGet } from "@/lib/api";

async function getStat(params: Record<string, string>) {
  try {
    const data = await apiGet("/api/profiles", { ...params, limit: "1" });
    return data.total as number;
  } catch {
    return 0;
  }
}

export default async function DashboardPage() {
  const [total, male, female] = await Promise.all([
    getStat({}),
    getStat({ gender: "male" }),
    getStat({ gender: "female" }),
  ]);

  const topCountriesData = await apiGet("/api/profiles", {
    limit: "100",
    sort_by: "country_id",
    order: "asc",
  }).catch(() => ({ data: [] }));

  const countryCounts: Record<string, { name: string; count: number }> = {};
  for (const p of topCountriesData.data ?? []) {
    const key = p.country_id as string;
    if (!countryCounts[key]) countryCounts[key] = { name: p.country_name ?? key, count: 0 };
    countryCounts[key].count++;
  }
  const topCountries = Object.entries(countryCounts)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5);

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="cards">
        <div className="card">
          <div className="label">Total Profiles</div>
          <div className="value">{total.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="label">Male</div>
          <div className="value">{male.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="label">Female</div>
          <div className="value">{female.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="label">Other / Unknown</div>
          <div className="value">{(total - male - female).toLocaleString()}</div>
        </div>
      </div>

      {topCountries.length > 0 && (
        <>
          <h2>Top Countries (sample)</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Count (sample)</th>
                </tr>
              </thead>
              <tbody>
                {topCountries.map(([code, { name, count }]) => (
                  <tr key={code}>
                    <td>{name} ({code})</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
