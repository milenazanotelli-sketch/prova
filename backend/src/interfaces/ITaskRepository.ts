import { Task } from '../domain/entities/Task';

export interface CreateTaskDTO {
  user_id: number;
  title: string;
  description?: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
}

export interface ITaskRepository {
  findById(id: number): Promise<Task | null>;
  findAllByUserId(userId: number): Promise<Task[]>;
  create(data: CreateTaskDTO): Promise<Task>;
  update(id: number, data: UpdateTaskDTO): Promise<Task | null>;
  delete(id: number): Promise<boolean>;
}
