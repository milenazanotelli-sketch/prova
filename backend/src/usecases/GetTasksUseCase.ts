import { ITaskRepository } from '../interfaces/ITaskRepository';
import { ILogger } from '../utils/logger';
import { Task } from '../domain/entities/Task';

export class GetTasksUseCase {
  constructor(
    private taskRepository: ITaskRepository,
    private logger: ILogger
  ) {}

  async execute(userId: number): Promise<Task[]> {
    this.logger.info(`Retrieving tasks for user ${userId}`);
    const tasks = await this.taskRepository.findAllByUserId(userId);
    this.logger.info(`Retrieved ${tasks.length} tasks for user ${userId}`);
    return tasks;
  }
}
