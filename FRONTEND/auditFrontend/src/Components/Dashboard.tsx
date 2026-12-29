
import { useState } from "react";
import Sidebar from "./Sidebar";
import Tasks from "./Tasks";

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
          <span style={styles.roleBadge}>{role}</span>
        </header>

        {activePage === "Overview" && (
          <section>
            <h2>Welcome to AuditTracker</h2>
            <p style={styles.subtitle}>
              Your audit workspace at a glance.
            </p>

            <div style={styles.grid}>
              <button
                style={styles.card}
                onClick={() =>
                  setActivePage(role === "Admin" ? "Tasks" : "My Tasks")
                }
              >
                <h3>Tasks</h3>
                <p>View and manage audit assignments.</p>
                <span>Open →</span>
              </button>

              {role === "Admin" && (
                <>
                  <button
                    style={styles.card}
                    onClick={() => setActivePage("Members")}
                  >
                    <h3>Members</h3>
                    <p>Manage organization members.</p>
                    <span>Open →</span>
                  </button>

                  <button
                    style={styles.card}
                    onClick={() => setActivePage("Audit Logs")}
                  >
                    <h3>Audit Logs</h3>
                    <p>Review workspace activity.</p>
                    <span>Open →</span>
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {(activePage === "Tasks" || activePage === "My Tasks") && (
          <Tasks role={role} />
        )}

        {activePage !== "Overview" &&
          activePage !== "Tasks" &&
          activePage !== "My Tasks" && (
            <section style={styles.placeholder}>
              <h2>{activePage}</h2>
              <p style={styles.subtitle}>Coming up next.</p>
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
  },
  roleBadge: {
    background: "#252f49",
    color: "#a5b4fc",
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "12px",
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
