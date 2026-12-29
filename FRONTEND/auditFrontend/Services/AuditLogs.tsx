import { useEffect, useState } from "react";
import {
  AuditLog,
  getAuditLogs,
} from "../services/auditLogService";

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLogs = async () => {
      try {
        setError("");
        const data = await getAuditLogs();
        setLogs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load audit logs.");
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={styles.heading}>Audit Logs</h2>
        <p style={styles.subtitle}>Track activity across your organization.</p>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.wrapper}>
        {loading ? (
          <p style={styles.message}>Loading audit logs...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Action</th>
                <th style={styles.th}>Entity</th>
                <th style={styles.th}>Entity ID</th>
                <th style={styles.th}>User ID</th>
                <th style={styles.th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td style={styles.td}>
                    <span style={styles.action}>{log.action}</span>
                  </td>
                  <td style={styles.td}>{log.entityName}</td>
                  <td style={styles.td}>{log.entityId}</td>
                  <td style={styles.td}>{log.userId}</td>
                  <td style={styles.td}>
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))}

              {logs.length === 0 && (
                <tr>
                  <td style={styles.td} colSpan={5}>
                    No audit activity found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  heading: { fontSize: 24, margin: 0, color: "#172033" },
  subtitle: { color: "#778198", marginTop: 6 },
  wrapper: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    overflowX: "auto",
  },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  th: {
    padding: 15,
    background: "#f8fafc",
    color: "#667085",
    fontSize: 13,
    borderBottom: "1px solid #e5e7eb",
  },
  td: { padding: 15, borderBottom: "1px solid #eef0f4", color: "#344054" },
  action: {
    background: "#eef2ff",
    color: "#4338ca",
    borderRadius: 20,
    padding: "5px 10px",
    fontSize: 12,
  },
  error: { color: "#dc2626" },
  message: { padding: 20, color: "#667085" },
};