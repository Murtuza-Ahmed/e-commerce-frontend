import { useEffect, useState } from "react";
import { SEO } from "@/components/SEO";
import { TableSkeleton } from "@/components/ui";
import { ApiError } from "@/lib";
import { useAdminAuditLogs } from "../hooks/use-admin-lists";
import type { AuditLog } from "../types";
import { toast } from "sonner";
import { Search, ChevronLeft, ChevronRight, ScrollText, Loader2 } from "lucide-react";

const LIMIT = 20;

function errMsg(e: unknown, fallback: string): string {
  return e instanceof ApiError ? e.message : fallback;
}

function actionBadge(action: string): string {
  const a = action.toLowerCase();
  if (a.includes("delete")) return "bg-destructive/10 text-destructive";
  if (a.includes("create")) return "bg-success/10 text-success";
  if (a.includes("update") || a.includes("set")) return "bg-primary/10 text-primary";
  return "bg-muted text-muted-foreground";
}

function detailsSummary(details?: Record<string, unknown> | null): string {
  if (!details) return "—";
  const s = JSON.stringify(details);
  return s.length > 80 ? s.slice(0, 80) + "…" : s;
}

const inputCls = "input bg-card px-3";

const AdminAuditLogs = () => {
  const [page, setPage] = useState(1);
  const [searching, setSearching] = useState(false);

  const [action, setAction] = useState("");
  const [actor, setActor] = useState("");
  // Submit hue filters — query inhi par chalti hai (typing se nahi).
  const [submitted, setSubmitted] = useState({ action: "", actor: "" });

  // S3 React Query pilot. `lastMeta` pehle wala behavior rakhta hai:
  // page badalne par header ka total purana rehta hai, table ki jagah
  // skeleton aata hai.
  const logsQuery = useAdminAuditLogs({
    page,
    limit: LIMIT,
    action: submitted.action || undefined,
    actor: submitted.actor || undefined,
  });
  const logs: AuditLog[] = logsQuery.data?.data ?? [];
  const loading = logsQuery.isLoading;
  const [lastMeta, setLastMeta] = useState<{ total: number; totalPages: number } | null>(null);
  useEffect(() => {
    if (logsQuery.data) {
      setLastMeta({
        total: logsQuery.data.meta.total,
        totalPages: Math.max(1, logsQuery.data.meta.totalPages),
      });
    }
  }, [logsQuery.data]);
  const total = logsQuery.data?.meta.total ?? lastMeta?.total ?? 0;
  const totalPages = logsQuery.data
    ? Math.max(1, logsQuery.data.meta.totalPages)
    : (lastMeta?.totalPages ?? 1);

  useEffect(() => {
    if (logsQuery.error) toast.error(errMsg(logsQuery.error, "Audit logs load nahi ho sake"));
  }, [logsQuery.error]);

  useEffect(() => {
    if (!logsQuery.isFetching) setSearching(false);
  }, [logsQuery.isFetching]);

  const handleSearch = () => {
    setSearching(true);
    setPage(1);
    const next = { action: action.trim(), actor: actor.trim() };
    if (next.action === submitted.action && next.actor === submitted.actor && page === 1) {
      void logsQuery.refetch();
    } else {
      setSubmitted(next);
    }
  };

  const gotoPage = (p: number) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  };

  return (
    <div>
      <SEO title="Admin - Audit Logs" />

      <div className="mb-8">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="font-display font-semibold text-display-3 md:text-display-2 flex items-center gap-3">
          <ScrollText className="w-7 h-7 text-primary shrink-0" />
          Audit Logs
        </h1>
        <p className="text-small font-body text-muted-foreground mt-2">
          {total} total events — har staff action ka record
        </p>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <input
          value={action}
          onChange={(e) => setAction(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className={`${inputCls} flex-1`}
          placeholder="Action filter — e.g. users.delete"
          aria-label="Filter by action"
        />
        <input
          value={actor}
          onChange={(e) => setActor(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className={`${inputCls} flex-1`}
          placeholder="Actor email — e.g. admin@al-ucaaz.com"
          aria-label="Filter by actor email"
        />
        <button onClick={handleSearch} disabled={searching} className="btn-primary">
          {searching ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          Search
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <TableSkeleton rows={8} cols={5} />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left text-caption font-body font-semibold tracking-wider uppercase text-muted-foreground px-4 py-3">
                    Time
                  </th>
                  <th className="text-left text-caption font-body font-semibold tracking-wider uppercase text-muted-foreground px-4 py-3">
                    Actor
                  </th>
                  <th className="text-left text-caption font-body font-semibold tracking-wider uppercase text-muted-foreground px-4 py-3">
                    Action
                  </th>
                  <th className="text-left text-caption font-body font-semibold tracking-wider uppercase text-muted-foreground px-4 py-3 hidden md:table-cell">
                    Target
                  </th>
                  <th className="text-left text-caption font-body font-semibold tracking-wider uppercase text-muted-foreground px-4 py-3 hidden lg:table-cell">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                  >
                    <td className="px-4 py-3 text-caption font-body text-muted-foreground whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-small font-body font-medium max-w-[200px] truncate">
                      {log.actorEmail ?? "system"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-caption font-body font-semibold tracking-wider uppercase px-2 py-1 rounded-sm font-mono ${actionBadge(log.action)}`}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-caption font-body text-muted-foreground hidden md:table-cell">
                      {log.targetType
                        ? `${log.targetType}${log.targetId ? ` · ${log.targetId.slice(0, 8)}` : ""}`
                        : "—"}
                    </td>
                    <td
                      className="px-4 py-3 text-caption font-body text-muted-foreground hidden lg:table-cell max-w-[280px] truncate"
                      title={log.details ? JSON.stringify(log.details) : undefined}
                    >
                      {detailsSummary(log.details)}
                    </td>
                  </tr>
                ))}
                {logs.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-small font-body text-muted-foreground"
                    >
                      Koi audit log nahi mila.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-border">
            <p className="text-caption font-body text-muted-foreground">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => gotoPage(page - 1)}
                disabled={page <= 1}
                className="btn-outline btn-sm"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                onClick={() => gotoPage(page + 1)}
                disabled={page >= totalPages}
                className="btn-outline btn-sm"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAuditLogs;
