
import api from "../src/api";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  dueDate: string;
  assignedUserId: number;
}

export interface CreateTaskData {
  title: string;
  description: string;
  dueDate: string;
  assignedUserId: number;
}

export const getTasks = (page = 1, pageSize = 10) => {
  return api(`/api/tasks?page=${page}&pageSize=${pageSize}`) as Promise<Task[]>;
};

export const createTask = (data: CreateTaskData) => {
  return api("/api/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateTaskStatus = (taskId: number, status: string) => {
  return api(`/api/tasks/${taskId}/status`, {
    method: "PATCH",
    body: JSON.stringify(status),
  });
};
