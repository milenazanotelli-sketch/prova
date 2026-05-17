import TaskRepository from '../repositories/TaskRepository';
import { AuthorizationError, NotFoundError } from '../errors';
import { Task } from '../domain/entities/Task';

interface CreateTaskDTO {
  title: string;
  description?: string;
}

interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
}

class TaskService {
  private taskRepository: TaskRepository;

  constructor(taskRepository: TaskRepository) {
    this.taskRepository = taskRepository;
  }

  async getTasks(userId: number): Promise<Task[]> {
    return this.taskRepository.findAllByUserId(userId);
  }

  async createTask(userId: number, taskData: CreateTaskDTO): Promise<Task> {
    return this.taskRepository.create({
      user_id: userId,
      ...taskData,
    });
  }

  async updateTask(userId: number, taskId: number, taskData: UpdateTaskDTO): Promise<Task> {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new NotFoundError('Task');
    }
    if (!task.isOwnedBy(userId)) {
      throw new AuthorizationError('You are not authorized to modify this task');
    }

    const updatedTask = await this.taskRepository.update(taskId, taskData);
    if (!updatedTask) {
      throw new Error('Failed to update task');
    }
    return updatedTask;
  }

  async deleteTask(userId: number, taskId: number): Promise<boolean> {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new NotFoundError('Task');
    }
    if (!task.isOwnedBy(userId)) {
      throw new AuthorizationError('You are not authorized to delete this task');
    }
    return this.taskRepository.delete(taskId);
  }
}

export default TaskService;
