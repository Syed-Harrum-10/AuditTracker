
import { useState } from "react";
import { login, register } from "../Services/authService";
import Dashboard from "./Components/Dashboard";

type Role = "Admin" | "Member";

function getRole(): Role {
  const token = localStorage.getItem("token");

  if (!token) return "Member";

  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );

    const role =
      payload.role ||
      payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    return role === "Admin" ? "Admin" : "Member";
  } catch {
    return "Member";
  }
}

function App() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const [role, setRole] = useState<Role>(getRole);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login({ email, password });
        setRole(getRole());
        setAuthenticated(true);
      } else {
        await register({
          name: organizationName,
          username,
          email,
          password,
        });

        setMode("login");
        setPassword("");
        setError("");
        alert("Registration successful. Please sign in.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuthenticated(false);
    setRole("Member");
    setEmail("");
    setPassword("");
  };

  if (authenticated) {
    return <Dashboard role={role} onLogout={handleLogout} />;
  }

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>A</div>

        <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
          {mode === "login" ? "Welcome back" : "Create your workspace"}
        </h1>

        <p style={{ color: "#94a3b8", fontSize: "14px" }}>
          {mode === "login"
            ? "Sign in to your AuditTracker account."
            : "Register your organization to get started."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <label style={styles.label}>Organization name</label>
              <input
                style={styles.input}
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                required
                placeholder="Organization name"
              />

              <label style={styles.label}>Username</label>
              <input
                style={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Your username"
              />
            </>
          )}

          <label style={styles.label}>Email address</label>
          <input
            style={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <p style={styles.footer}>
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            style={styles.switchButton}
          >
            {mode === "login" ? "Register" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0b1120",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    fontFamily: "Inter, Arial, sans-serif",
    color: "#f8fafc",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#111c30",
    border: "1px solid #26344c",
    borderRadius: "16px",
    padding: "40px",
    boxSizing: "border-box",
  },
  logo: {
    width: "42px",
    height: "42px",
    background: "#6366f1",
    borderRadius: "10px",
    display: "grid",
    placeItems: "center",
    fontSize: "22px",
    fontWeight: 700,
    marginBottom: "24px",
  },
  label: {
    display: "block",
    marginTop: "18px",
    fontSize: "13px",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    padding: "13px",
    marginTop: "8px",
    background: "#0b1120",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "white",
    boxSizing: "border-box",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "24px",
    background: "#6366f1",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
  },
  error: {
    color: "#f87171",
    fontSize: "13px",
  },
  footer: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "14px",
    marginTop: "24px",
  },
  switchButton: {
    background: "none",
    border: "none",
    color: "#818cf8",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default App;
