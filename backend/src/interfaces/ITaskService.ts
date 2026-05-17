import { Task } from '../domain/entities/Task';

export interface CreateTaskDTO {
  title: string;
  description?: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
}

export interface ITaskService {
  getTasks(userId: number): Promise<Task[]>;
  createTask(userId: number, data: CreateTaskDTO): Promise<Task>;
  updateTask(userId: number, taskId: number, data: UpdateTaskDTO): Promise<Task>;
  deleteTask(userId: number, taskId: number): Promise<boolean>;
}
