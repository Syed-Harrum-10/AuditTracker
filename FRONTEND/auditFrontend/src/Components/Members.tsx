import { useEffect, useState } from "react";
import { createUser, getUsers, type User } from "../../Services/userService";

export default function Members() {
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const loadMembers = async () => {
    try {
      setError("");
      const data = await getUsers();
      setMembers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await createUser(form);

      setForm({ username: "", email: "", password: "" });
      setShowForm(false);
      await loadMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create member.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.heading}>Members</h2>
          <p style={styles.subtitle}>Manage people in your organization.</p>
        </div>

        <button style={styles.primaryButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Member"}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm && (
        <form onSubmit={handleCreate} style={styles.form}>
          <h3 style={styles.formHeading}>Create Member</h3>

          <input
            style={styles.input}
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Temporary password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <button style={styles.primaryButton} disabled={saving}>
            {saving ? "Creating..." : "Create Member"}
          </button>
        </form>
      )}

      <div style={styles.tableWrapper}>
        {loading ? (
          <p style={styles.message}>Loading members...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Username</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
              </tr>
            </thead>

            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td style={styles.td}>{member.username}</td>
                  <td style={styles.td}>{member.email}</td>
                  <td style={styles.td}>
                    <span style={styles.role}>{member.role}</span>
                  </td>
                </tr>
              ))}

              {members.length === 0 && (
                <tr>
                  <td style={styles.td} colSpan={3}>
                    No members found.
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
  container: { width: "100%" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    gap: 16,
  },
  heading: { fontSize: 24, margin: 0, color: "#172033" },
  subtitle: { color: "#778198", marginTop: 6 },
  primaryButton: {
    background: "#4f46e5",
    color: "#fff",
    border: 0,
    borderRadius: 8,
    padding: "11px 16px",
    cursor: "pointer",
    fontWeight: 600,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    background: "#fff",
    padding: 20,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    marginBottom: 24,
    maxWidth: 500,
  },
  formHeading: { margin: "0 0 8px", color: "#172033" },
  input: {
    padding: 12,
    border: "1px solid #d8dce5",
    borderRadius: 8,
    fontSize: 14,
  },
  tableWrapper: {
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
  role: {
    background: "#eef2ff",
    color: "#4338ca",
    borderRadius: 20,
    padding: "5px 10px",
    fontSize: 12,
  },
  error: { color: "#dc2626", marginBottom: 16 },
  message: { padding: 20, color: "#667085" },
};