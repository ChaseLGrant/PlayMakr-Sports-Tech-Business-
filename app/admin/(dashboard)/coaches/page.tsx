import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/server/auth";
import { listCoachSignups } from "@/lib/server/coach-signups";
import { coachDivisions, coachLabel, coachRoles } from "@/lib/coach-signup";
import { Card, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Coach signups" };

export default async function CoachSignupsPage() {
  await requireAdmin();
  const rows = await listCoachSignups(await getDb());
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Coach signups</h1>
        <p className="mt-1 text-sm text-slate-500">
          Free-spot claims from /coaches. {rows.length} total.
        </p>
      </div>
      <Card>
        {rows.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No signups yet.</p>
        ) : (
          <div className="-mx-5 overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Received</th>
                  <th className="px-5 py-2.5 font-medium">Name</th>
                  <th className="px-5 py-2.5 font-medium">Program</th>
                  <th className="px-5 py-2.5 font-medium">Role</th>
                  <th className="px-5 py-2.5 font-medium">Division</th>
                  <th className="px-5 py-2.5 font-medium">Contact</th>
                  <th className="px-5 py-2.5 font-medium">What eats their time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="whitespace-nowrap px-5 py-3 text-slate-500">{fmtDate(r.created_at, true)}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{r.name}</td>
                    <td className="px-5 py-3">{r.program}</td>
                    <td className="px-5 py-3">{coachLabel(coachRoles, r.role)}</td>
                    <td className="px-5 py-3">{r.division ? coachLabel(coachDivisions, r.division) : "—"}</td>
                    <td className="px-5 py-3">
                      <a href={`mailto:${r.email}`} className="text-electric-600 hover:underline">{r.email}</a>
                      {r.phone && <span className="block text-slate-500">{r.phone}</span>}
                    </td>
                    <td className="max-w-xs px-5 py-3 text-slate-600">{r.time_sink || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
