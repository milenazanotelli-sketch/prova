import { ITaskRepository, UpdateTaskDTO } from '../interfaces/ITaskRepository';
import { ILogger } from '../utils/logger';
import { Task } from '../domain/entities/Task';
import { TaskValidator } from '../validators/TaskValidator';
import { AuthorizationError, NotFoundError, ValidationError } from '../errors';

export class UpdateTaskUseCase {
  constructor(
    private taskRepository: ITaskRepository,
    private logger: ILogger
  ) {}

  async execute(userId: number, taskId: number, data: UpdateTaskDTO): Promise<Task> {
    this.logger.info(`Updating task ${taskId} for user ${userId}`);

    const validation = TaskValidator.validateUpdate(data);
    if (!validation.isValid) {
      this.logger.warn('Task validation failed', { errors: validation.errors });
      throw new ValidationError(validation.errors.join(', '));
    }

    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      this.logger.warn(`Task ${taskId} not found`);
      throw new NotFoundError('Task');
    }

    if (!task.isOwnedBy(userId)) {
      this.logger.warn(`User ${userId} attempted to update task ${taskId} owned by user ${task.userId}`);
      throw new AuthorizationError('You are not authorized to modify this task');
    }

    const updatedTask = await this.taskRepository.update(taskId, data);
    if (!updatedTask) {
      this.logger.error(`Failed to update task ${taskId}`);
      throw new Error('Failed to update task');
    }

    this.logger.info(`Task ${taskId} updated successfully`);
    return updatedTask;
  }
}
