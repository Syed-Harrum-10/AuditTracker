
import { useEffect, useState } from "react";
import {
  getTasks,
  updateTaskStatus,
  type Task,
} from "../../Services/taskService";

interface TasksProps {
  role: "Admin" | "Member";
}

const Tasks = ({ role }: TasksProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateTaskStatus(id, status);
      await loadTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Tasks</h2>
          <p style={styles.subtitle}>
            Manage and track your audit assignments.
          </p>
        </div>

        <button style={styles.refresh} onClick={loadTasks}>
          Refresh
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {loading ? (
        <p style={styles.subtitle}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div style={styles.empty}>
          <h3>No tasks yet</h3>
          <p>Your assigned tasks will appear here.</p>
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Task</th>
                <th style={styles.th}>Due Date</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Update</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td style={styles.td}>
                    <strong>{task.title}</strong>
                    <p style={styles.description}>{task.description}</p>
                  </td>

                  <td style={styles.td}>
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No date"}
                  </td>

                  <td style={styles.td}>
                    <span style={styles.status}>{task.status}</span>
                  </td>

                  <td style={styles.td}>
                    <select
                      value={task.status}
                      disabled={task.status === "Completed"}
                      onChange={(e) =>
                        handleStatusChange(task.id, e.target.value)
                      }
                      style={styles.select}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  title: { fontSize: "22px", margin: 0, color: "#f8fafc" },
  subtitle: { color: "#94a3b8", fontSize: "13px" },
  refresh: {
    padding: "10px 16px",
    background: "#252f49",
    color: "#c7d2fe",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  error: { color: "#f87171", fontSize: "13px" },
  empty: {
    background: "#111c30",
    padding: "40px",
    textAlign: "center",
    borderRadius: "12px",
    color: "#94a3b8",
  },
  tableContainer: {
    overflowX: "auto",
    background: "#111c30",
    border: "1px solid #26344c",
    borderRadius: "12px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    color: "#e2e8f0",
  },
  th: {
    padding: "16px",
    color: "#94a3b8",
    fontSize: "12px",
    borderBottom: "1px solid #26344c",
  },
  td: {
    padding: "16px",
    fontSize: "13px",
    borderBottom: "1px solid #26344c",
  },
  description: {
    color: "#94a3b8",
    fontSize: "12px",
    marginBottom: 0,
  },
  status: {
    background: "#252f49",
    color: "#a5b4fc",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "11px",
  },
  select: {
    background: "#0b1120",
    color: "#e2e8f0",
    border: "1px solid #334155",
    padding: "8px",
    borderRadius: "6px",
  },
};

export default Tasks;
