import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Tasks from "./Tasks";
import Members from "./Members";
import AuditLogs from "./AuditLogs";
import { getTasks, type Task } from "../../Services/taskService";
import { getUsers } from "../../Services/userService";

type Role = "Admin" | "Member";
type Page = "Overview" | "Tasks" | "My Tasks" | "Members" | "Audit Logs";

interface Props {
  role: Role;
  onLogout: () => void;
}

export default function Dashboard({ role, onLogout }: Props) {
  const [activePage, setActivePage] = useState<Page>("Overview");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [memberCount, setMemberCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setError("");

        const taskData = await getTasks();
        setTasks(taskData);

        if (role === "Admin") {
          const users = await getUsers();
          setMemberCount(users.length);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [role, activePage]);

  const completedTasks = tasks.filter(
    (task) => task.status?.toLowerCase() === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status?.toLowerCase() === "pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status?.toLowerCase() === "inprogress"
      || task.status?.toLowerCase() === "in progress"
  ).length;

  const renderPage = () => {
    switch (activePage) {
      case "Tasks":
      case "My Tasks":
        return <Tasks role={role} />;

      case "Members":
        return role === "Admin" ? <Members /> : null;

      case "Audit Logs":
        return role === "Admin" ? <AuditLogs /> : null;

      default:
        return (
          <div>
            <div style={styles.welcome}>
              <div>
                <h2 style={styles.heading}>Overview</h2>
                <p style={styles.subtitle}>
                  Here's what's happening in your organization.
                </p>
              </div>
            </div>

            {error && <p style={styles.error}>{error}</p>}

            {loading ? (
              <p style={styles.muted}>Loading dashboard...</p>
            ) : (
              <>
                <div style={styles.grid}>
                  <StatCard label="Total Tasks" value={tasks.length} />
                  <StatCard label="Pending" value={pendingTasks} />
                  <StatCard label="In Progress" value={inProgressTasks} />
                  <StatCard label="Completed" value={completedTasks} />

                  {role === "Admin" && (
                    <StatCard label="Members" value={memberCount} />
                  )}
                </div>

                <div style={styles.recent}>
                  <h3 style={styles.sectionHeading}>Recent Tasks</h3>

                  {tasks.length === 0 ? (
                    <p style={styles.muted}>No tasks available yet.</p>
                  ) : (
                    tasks.slice(0, 5).map((task) => (
                      <div key={task.id} style={styles.taskRow}>
                        <div>
                          <strong style={styles.taskTitle}>{task.title}</strong>
                          <p style={styles.taskDescription}>
                            {task.description}
                          </p>
                        </div>

                        <span style={styles.taskStatus}>{task.status}</span>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        );
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar
        role={role}
        activePage={activePage}
        onNavigate={(page) => setActivePage(page as Page)}
        onLogout={onLogout}
      />

      <main style={styles.main}>
        {renderPage()}
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div style={styles.statCard}>
      <p style={styles.statLabel}>{label}</p>
      <h3 style={styles.statValue}>{value}</h3>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f8fafc",
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: "32px",
    overflowX: "hidden",
  },
  welcome: { marginBottom: 26 },
  heading: { fontSize: 26, margin: 0, color: "#172033" },
  subtitle: { color: "#778198", marginTop: 6 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: 16,
    marginBottom: 28,
  },
  statCard: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 20,
  },
  statLabel: { margin: 0, color: "#778198", fontSize: 14 },
  statValue: { margin: "12px 0 0", fontSize: 28, color: "#172033" },
  recent: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 20,
  },
  sectionHeading: { margin: "0 0 16px", color: "#172033" },
  taskRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    padding: "14px 0",
    borderBottom: "1px solid #eef0f4",
  },
  taskTitle: { color: "#344054" },
  taskDescription: {
    color: "#98a2b3",
    fontSize: 13,
    margin: "5px 0 0",
  },
  taskStatus: {
    color: "#4338ca",
    background: "#eef2ff",
    borderRadius: 20,
    padding: "5px 10px",
    fontSize: 12,
    whiteSpace: "nowrap",
  },
  muted: { color: "#98a2b3" },
  error: { color: "#dc2626" },
};