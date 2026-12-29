
import { useEffect, useState } from "react";
import { createTask } from "../../Services/taskService";
import { getUsers, type User } from "../../Services/userService";


interface CreateTaskProps {
  onCreated: () => void;
  onCancel: () => void;
}

const CreateTask = ({ onCreated, onCancel }: CreateTaskProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await createTask({
        title,
        description,
        dueDate: new Date(dueDate).toISOString(),
        assignedUserId: Number(assignedUserId),
      });

      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h2>Create New Task</h2>
      <p style={styles.subtitle}>Assign an audit task to an organization member.</p>

      <form onSubmit={handleSubmit}>
        <label style={styles.label}>Task title</label>
        <input
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          required
        />

        <label style={styles.label}>Description</label>
        <textarea
          style={{ ...styles.input, minHeight: "100px", resize: "vertical" }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the task"
          required
        />

        <label style={styles.label}>Due date</label>
        <input
          style={styles.input}
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <label style={styles.label}>Assign to member</label>
        <select
          style={styles.input}
          value={assignedUserId}
          onChange={(e) => setAssignedUserId(e.target.value)}
          required
        >
          <option value="">Select a member</option>
          {users
            .filter((user) => user.role === "Member")
            .map((user) => (
              <option key={user.id} value={user.id}>
                {user.username} ({user.email})
              </option>
            ))}
        </select>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.actions}>
          <button type="button" style={styles.cancel} onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" style={styles.submit} disabled={loading}>
            {loading ? "Creating..." : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    maxWidth: "600px",
    background: "#111c30",
    border: "1px solid #26344c",
    borderRadius: "12px",
    padding: "28px",
    color: "#f8fafc",
  },
  subtitle: { color: "#94a3b8", fontSize: "13px" },
  label: {
    display: "block",
    marginTop: "20px",
    marginBottom: "8px",
    fontSize: "13px",
  },
  input: {
    width: "100%",
    padding: "12px",
    background: "#0b1120",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "white",
    boxSizing: "border-box",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "24px",
  },
  cancel: {
    padding: "11px 18px",
    background: "transparent",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "#cbd5e1",
    cursor: "pointer",
  },
  submit: {
    padding: "11px 18px",
    background: "#6366f1",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
  error: { color: "#f87171", fontSize: "13px" },
};

export default CreateTask;
