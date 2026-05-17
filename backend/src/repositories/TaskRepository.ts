import { Task as TaskModel } from '../models';
import { Task } from '../domain/entities/Task';
import { TaskMapper } from '../mappers/TaskMapper';
import { CreateTaskDTO, UpdateTaskDTO } from '../interfaces/ITaskRepository';

class TaskRepository {
  async findById(id: number): Promise<Task | null> {
    const task = await TaskModel.findByPk(id);
    return task ? TaskMapper.toDomain(task) : null;
  }

  async findAllByUserId(userId: number): Promise<Task[]> {
    const tasks = await TaskModel.findAll({
      where: { user_id: userId },
      order: [['created_at', 'ASC']],
    });
    return TaskMapper.toDomainList(tasks);
  }

  async create(taskData: CreateTaskDTO): Promise<Task> {
    const task = await TaskModel.create(taskData);
    return TaskMapper.toDomain(task);
  }

  async update(id: number, taskData: UpdateTaskDTO): Promise<Task | null> {
    const task = await TaskModel.findByPk(id);
    if (!task) return null;
    await task.update(taskData);
    return TaskMapper.toDomain(task);
  }

  async delete(id: number): Promise<boolean> {
    const task = await TaskModel.findByPk(id);
    if (!task) return false;
    await task.destroy();
    return true;
  }
}

export default TaskRepository;
