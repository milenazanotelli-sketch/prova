import { ITaskRepository } from '../interfaces/ITaskRepository';
import { ILogger } from '../utils/logger';
import { AuthorizationError, NotFoundError } from '../errors';

export class DeleteTaskUseCase {
  constructor(
    private taskRepository: ITaskRepository,
    private logger: ILogger
  ) {}

  async execute(userId: number, taskId: number): Promise<boolean> {
    this.logger.info(`Deleting task ${taskId} for user ${userId}`);

    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      this.logger.warn(`Task ${taskId} not found`);
      throw new NotFoundError('Task');
    }

    if (!task.isOwnedBy(userId)) {
      this.logger.warn(`User ${userId} attempted to delete task ${taskId} owned by user ${task.userId}`);
      throw new AuthorizationError('You are not authorized to delete this task');
    }

    const deleted = await this.taskRepository.delete(taskId);
    if (deleted) {
      this.logger.info(`Task ${taskId} deleted successfully`);
    } else {
      this.logger.error(`Failed to delete task ${taskId}`);
    }
    return deleted;
  }
}
