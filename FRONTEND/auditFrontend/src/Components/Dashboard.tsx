
import { useState } from "react";
import Sidebar from "./Sidebar";

interface DashboardProps {
  role: "Admin" | "Member";
  onLogout: () => void;
}

const Dashboard = ({ role, onLogout }: DashboardProps) => {
  const [activePage, setActivePage] = useState("Overview");

  return (
    <div style={styles.layout}>
      <Sidebar
        role={role}
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={onLogout}
      />

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>{activePage}</h1>
            <p style={styles.subtitle}>
              Manage your organization's audit workspace.
            </p>
          </div>

          <div style={styles.roleBadge}>{role}</div>
        </header>

        {activePage === "Overview" && (
          <section>
            <h2 style={styles.welcome}>Welcome to AuditTracker</h2>
            <p style={styles.description}>
              Your workspace is ready. Use the navigation to manage your work.
            </p>

            <div style={styles.grid}>
              {[
                {
                  title: "Tasks",
                  description: "View and manage audit tasks.",
                },
                ...(role === "Admin"
                  ? [
                      {
                        title: "Members",
                        description: "Manage your organization members.",
                      },
                      {
                        title: "Audit Logs",
                        description: "Review workspace activity.",
                      },
                    ]
                  : []),
              ].map((item) => (
                <button
                  key={item.title}
                  style={styles.card}
                  onClick={() => setActivePage(item.title === "Tasks" && role === "Member" ? "My Tasks" : item.title)}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>Open →</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {activePage !== "Overview" && (
          <section style={styles.placeholder}>
            <h2>{activePage}</h2>
            <p>This section will be connected to your backend next.</p>
          </section>
        )}
      </main>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  layout: {
    minHeight: "100vh",
    display: "flex",
    background: "#0b1120",
    color: "#f8fafc",
    fontFamily: "Inter, Arial, sans-serif",
  },
  main: {
    flex: 1,
    padding: "36px",
    minWidth: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: "28px",
    borderBottom: "1px solid #26344c",
    marginBottom: "36px",
  },
  heading: {
    fontSize: "25px",
    margin: 0,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    marginTop: "8px",
  },
  roleBadge: {
    background: "#252f49",
    color: "#a5b4fc",
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "12px",
  },
  welcome: {
    fontSize: "22px",
  },
  description: {
    color: "#94a3b8",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "18px",
    marginTop: "30px",
  },
  card: {
    textAlign: "left",
    padding: "24px",
    background: "#111c30",
    border: "1px solid #26344c",
    borderRadius: "12px",
    color: "#f8fafc",
    cursor: "pointer",
  },
  placeholder: {
    background: "#111c30",
    border: "1px solid #26344c",
    borderRadius: "12px",
    padding: "28px",
  },
};

export default Dashboard;
