import { useEffect, useState } from "react";
import { getTasks, type Task, updateTaskStatus } from "../../Services/taskService";
import CreateTask from "./CreateTask";
import TaskComments from "./TaskComments";

interface Props {
  role: "Admin" | "Member";
}

export default function Tasks({ role }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [expandedTask, setExpandedTask] = useState<number | null>(null);

  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleStatusChange = async (taskId: number, status: string) => {
    try {
      await updateTaskStatus(taskId, status);
      await loadTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update task.");
    }
  };

  if (showCreateForm) {
    return (
      <div>
        <button style={styles.backButton} onClick={() => setShowCreateForm(false)}>
          ← Back to Tasks
        </button>

        <CreateTask
          onCreated={() => {
            setShowCreateForm(false);
            loadTasks();
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      </div>
    );
  }

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.heading}>
            {role === "Admin" ? "All Tasks" : "My Tasks"}
          </h2>
          <p style={styles.subtitle}>Track and manage your assigned work.</p>
        </div>

        {role === "Admin" && (
          <button style={styles.primaryButton} onClick={() => setShowCreateForm(true)}>
            + Create Task
          </button>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.wrapper}>
        {loading ? (
          <p style={styles.message}>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p style={styles.message}>No tasks found.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} style={styles.task}>
              <div style={styles.taskMain}>
                <div style={{ flex: 1 }}>
                  <h3 style={styles.taskTitle}>{task.title}</h3>
                  <p style={styles.description}>{task.description}</p>
                  <span style={styles.dueDate}>
                    Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "Not set"}
                  </span>
                </div>

                <select
                  style={styles.status}
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="InProgress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <button
                style={styles.commentButton}
                onClick={() =>
                  setExpandedTask(expandedTask === task.id ? null : task.id)
                }
              >
                {expandedTask === task.id ? "Hide comments" : "View comments"}
              </button>

              {expandedTask === task.id && <TaskComments taskId={task.id} />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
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
  backButton: {
    background: "transparent",
    border: 0,
    color: "#4f46e5",
    cursor: "pointer",
    marginBottom: 20,
    fontSize: 14,
  },
  wrapper: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
  },
  task: {
    padding: "18px 0",
    borderBottom: "1px solid #eef0f4",
  },
  taskMain: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },
  taskTitle: { margin: "0 0 6px", color: "#172033", fontSize: 16 },
  description: { color: "#667085", margin: "0 0 8px", fontSize: 14 },
  dueDate: { color: "#98a2b3", fontSize: 12 },
  status: {
    padding: 9,
    border: "1px solid #d8dce5",
    borderRadius: 8,
    background: "#fff",
  },
  commentButton: {
    marginTop: 12,
    background: "transparent",
    color: "#4f46e5",
    border: 0,
    padding: 0,
    cursor: "pointer",
    fontWeight: 600,
  },
  error: { color: "#dc2626" },
  message: { padding: 20, color: "#667085" },
};