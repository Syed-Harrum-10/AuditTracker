import { useEffect, useState } from "react";
import {
  addTaskComment,
  getTaskComments,
  type TaskComment,
} from "../../Services/commentService";

interface Props {
  taskId: number;
}

export default function TaskComments({ taskId }: Props) {
  const [comments, setComments] = useState<TaskComment[]>([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const loadComments = async () => {
    try {
      setComments(await getTaskComments(taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load comments");
    }
  };

  useEffect(() => {
    loadComments();
  }, [taskId]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault?.();
  };

  return (
    <div style={styles.container}>
      {error && <p style={styles.error}>{error}</p>}

      {comments.length === 0 ? (
        <p style={styles.muted}>No comments yet.</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} style={styles.comment}>
            <p style={styles.content}>{comment.content}</p>
            <span style={styles.date}>
              {new Date(comment.createdAt).toLocaleString()}
            </span>
          </div>
        ))
      )}

      <form
        style={styles.form}
        onSubmit={async (event) => {
          event.preventDefault();
          try {
            await addTaskComment(taskId, content);
            setContent("");
            await loadComments();
          } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to add comment");
          }
        }}
      >
        <input
          style={styles.input}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Add a comment"
          required
        />
        <button style={styles.button} type="submit">Add</button>
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { marginTop: 12, paddingTop: 12, borderTop: "1px solid #eef0f4" },
  comment: { padding: "8px 0" },
  content: { margin: 0, color: "#344054", fontSize: 13 },
  date: { color: "#98a2b3", fontSize: 11 },
  form: { display: "flex", gap: 8, marginTop: 10 },
  input: { flex: 1, padding: 9, border: "1px solid #d8dce5", borderRadius: 8 },
  button: { padding: "9px 14px", border: 0, borderRadius: 8, background: "#4f46e5", color: "#fff" },
  muted: { color: "#98a2b3", fontSize: 13 },
  error: { color: "#dc2626", fontSize: 13 },
};