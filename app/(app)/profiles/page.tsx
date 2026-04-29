import Link from "next/link";
import { apiGet } from "@/lib/api";

interface SP {
  gender?: string;
  country_id?: string;
  age_group?: string;
  min_age?: string;
  max_age?: string;
  sort_by?: string;
  order?: string;
  page?: string;
  limit?: string;
}

export default async function ProfilesPage({ searchParams }: { searchParams: SP }) {
  const params: Record<string, string> = {};
  if (searchParams.gender) params.gender = searchParams.gender;
  if (searchParams.country_id) params.country_id = searchParams.country_id;
  if (searchParams.age_group) params.age_group = searchParams.age_group;
  if (searchParams.min_age) params.min_age = searchParams.min_age;
  if (searchParams.max_age) params.max_age = searchParams.max_age;
  if (searchParams.sort_by) params.sort_by = searchParams.sort_by;
  if (searchParams.order) params.order = searchParams.order;
  params.page = searchParams.page ?? "1";
  params.limit = searchParams.limit ?? "20";

  let result: any = null;
  let error = "";
  try {
    result = await apiGet("/api/profiles", params);
  } catch (e: any) {
    error = e.message;
  }

  const page = result?.page ?? 1;
  const totalPages = result?.total_pages ?? 1;
  const total = result?.total ?? 0;
  const profiles: any[] = result?.data ?? [];

  function pageUrl(p: number) {
    const sp = new URLSearchParams({ ...params, page: String(p) });
    return `/profiles?${sp.toString()}`;
  }

  return (
    <div className="page">
      <h1>Profiles</h1>

      <form method="GET" className="filters">
        <div className="field">
          <label>Gender</label>
          <select name="gender" defaultValue={searchParams.gender ?? ""}>
            <option value="">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="field">
          <label>Country Code</label>
          <input name="country_id" defaultValue={searchParams.country_id ?? ""} placeholder="e.g. US" />
        </div>
        <div className="field">
          <label>Age Group</label>
          <select name="age_group" defaultValue={searchParams.age_group ?? ""}>
            <option value="">All</option>
            <option value="child">Child</option>
            <option value="teen">Teen</option>
            <option value="young adult">Young Adult</option>
            <option value="adult">Adult</option>
            <option value="middle-aged">Middle-aged</option>
            <option value="senior">Senior</option>
          </select>
        </div>
        <div className="field">
          <label>Min Age</label>
          <input name="min_age" type="number" defaultValue={searchParams.min_age ?? ""} placeholder="0" style={{ width: 80 }} />
        </div>
        <div className="field">
          <label>Max Age</label>
          <input name="max_age" type="number" defaultValue={searchParams.max_age ?? ""} placeholder="120" style={{ width: 80 }} />
        </div>
        <div className="field">
          <label>Sort By</label>
          <select name="sort_by" defaultValue={searchParams.sort_by ?? ""}>
            <option value="">Default</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="country_id">Country</option>
          </select>
        </div>
        <div className="field">
          <label>Order</label>
          <select name="order" defaultValue={searchParams.order ?? "asc"}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Filter</button>
        <a href="/profiles" className="btn btn-secondary">Reset</a>
      </form>

      {error && <div className="error">{error}</div>}

      {result && (
        <>
          <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
            {total.toLocaleString()} profiles · Page {page}/{totalPages}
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
    </div>
  );
}
