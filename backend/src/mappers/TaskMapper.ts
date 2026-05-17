import { Task } from '../domain/entities/Task';
import TaskModel from '../models/Task';

export interface TaskAttributes {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  created_at: Date;
  updated_at: Date;
}

export class TaskMapper {
  static toDomain(model: TaskModel): Task {
    return new Task(
      model.id,
      model.user_id,
      model.title,
      model.description,
      model.created_at,
      model.updated_at
    );
  }

  static toModel(entity: Task): TaskAttributes {
    return {
      id: entity.id,
      user_id: entity.userId,
      title: entity.title,
      description: entity.description,
      created_at: entity.createdAt,
      updated_at: entity.updatedAt,
    };
  }

  static toDomainList(models: TaskModel[]): Task[] {
    return models.map((model) => this.toDomain(model));
  }
}
