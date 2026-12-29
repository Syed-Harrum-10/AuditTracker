import api from "../src/api";

export interface TaskComment {
  id: number;
  taskId: number;
  userId: number;
  content: string;
  createdAt: string;
}

export const getTaskComments = (
  taskId: number
): Promise<TaskComment[]> => {
  return api(`/api/tasks/${taskId}/comments`);
};

export const addTaskComment = (
  taskId: number,
  content: string
) => {
  return api(`/api/tasks/${taskId}/comments`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
};