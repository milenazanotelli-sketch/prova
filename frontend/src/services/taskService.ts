import api from './api';
import { Task } from '../types/task';

interface ListResponse {
  message: string;
  data: Task[];
}

interface ItemResponse {
  message: string;
  data: Task;
}

export const listTasks = async (): Promise<Task[]> => {
  const res = await api.get<ListResponse>('/tasks');
  return res.data.data;
};

export const createTask = async (input: { title: string; description?: string }): Promise<Task> => {
  const res = await api.post<ItemResponse>('/tasks', input);
  return res.data.data;
};

export const updateTask = async (
  id: number,
  input: { title?: string; description?: string | null }
): Promise<Task> => {
  const res = await api.put<ItemResponse>(`/tasks/${id}`, input);
  return res.data.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};
