import Link from "next/link";
import { apiGet } from "@/lib/api";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string; page?: string; limit?: string };
}) {
  const query = searchParams.q ?? "";
  let result: any = null;
  let error = "";

  if (query) {
    try {
      result = await apiGet("/api/profiles/search", {
        q: query,
        page: searchParams.page ?? "1",
        limit: searchParams.limit ?? "20",
      });
    } catch (e: any) {
      error = e.message;
    }
  }

  const profiles: any[] = result?.data ?? [];
  const page = result?.page ?? 1;
  const totalPages = result?.total_pages ?? 1;
  const total = result?.total ?? 0;

  function pageUrl(p: number) {
    const sp = new URLSearchParams({ q: query, page: String(p) });
    return `/search?${sp.toString()}`;
  }

  return (
    <div className="page">
      <h1>Natural Language Search</h1>
      <form method="GET" className="search-form">
        <input
          name="q"
          defaultValue={query}
          placeholder="e.g. adult females from Kenya aged 25–35"
          autoFocus
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {error && <div className="error">{error}</div>}

      {result && (
        <>
          <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
            {total.toLocaleString()} results for &quot;{query}&quot; · Page {page}/{totalPages}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Gender</th>
                  <th>Age</th>
                  <th>Age Group</th>
                  <th>Country</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((p: any) => (
                  <tr key={p.id}>
                    <td><Link href={`/profiles/${p.id}`}>{p.name}</Link></td>
                    <td>{p.gender}</td>
                    <td>{p.age}</td>
                    <td>{p.age_group}</td>
                    <td>{p.country_name ? `${p.country_name} (${p.country_id})` : p.country_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination">
            {page > 1 ? <Link href={pageUrl(page - 1)} className="btn btn-secondary">← Prev</Link> : <span />}
            <span>Page {page} of {totalPages}</span>
            {page < totalPages ? <Link href={pageUrl(page + 1)} className="btn btn-secondary">Next →</Link> : <span />}
          </div>
        </>
      )}

      {!result && !error && (
        <p style={{ color: "var(--muted)" }}>Enter a query to search profiles using natural language.</p>
      )}
    </div>
  );
}
