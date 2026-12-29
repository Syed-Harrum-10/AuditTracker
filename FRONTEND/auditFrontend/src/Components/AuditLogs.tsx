import { useEffect, useState } from "react";
import { getAuditLogs, type AuditLog } from "../../Services/auditLogService";

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAuditLogs()
      .then(setLogs)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load audit logs"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 style={styles.heading}>Audit Logs</h2>
      <p style={styles.subtitle}>Review organization activity.</p>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.container}>
        {loading ? (
          <p style={styles.muted}>Loading audit logs...</p>
        ) : logs.length === 0 ? (
          <p style={styles.muted}>No audit logs found.</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} style={styles.row}>
              <div>
                <strong style={styles.action}>{log.action}</strong>
                <p style={styles.detail}>{log.entityName} #{log.entityId}</p>
              </div>
              <span style={styles.date}>
                {new Date(log.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  heading: { margin: 0, color: "#172033", fontSize: 24 },
  subtitle: { color: "#778198", marginTop: 6, marginBottom: 24 },
  container: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    padding: "14px 0",
    borderBottom: "1px solid #eef0f4",
  },
  action: { color: "#344054" },
  detail: { color: "#98a2b3", fontSize: 13, margin: "5px 0 0" },
  date: { color: "#98a2b3", fontSize: 12, whiteSpace: "nowrap" },
  muted: { color: "#98a2b3" },
  error: { color: "#dc2626" },
};
