import { ITaskRepository, CreateTaskDTO as RepoCreateTaskDTO } from '../interfaces/ITaskRepository';
import { ILogger } from '../utils/logger';
import { Task } from '../domain/entities/Task';
import { TaskValidator } from '../validators/TaskValidator';
import { ValidationError } from '../errors';

export interface CreateTaskInput {
  title: string;
  description?: string;
}

export class CreateTaskUseCase {
  constructor(
    private taskRepository: ITaskRepository,
    private logger: ILogger
  ) {}

  async execute(userId: number, input: CreateTaskInput): Promise<Task> {
    this.logger.info(`Creating task for user ${userId}`, { title: input.title });

    const validation = TaskValidator.validateCreate(input);
    if (!validation.isValid) {
      this.logger.warn('Task validation failed', { errors: validation.errors });
      throw new ValidationError(validation.errors.join(', '));
    }

    const taskData: RepoCreateTaskDTO = {
      user_id: userId,
      title: input.title,
      description: input.description,
    };

    const task = await this.taskRepository.create(taskData);

    this.logger.info(`Task ${task.id} created successfully`, {
      taskId: task.id,
      userId,
    });

    return task;
  }
}
