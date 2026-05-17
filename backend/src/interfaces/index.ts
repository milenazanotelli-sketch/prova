export type { ITaskService } from './ITaskService';
export type { IAuthService } from './IAuthService';
export type { ITaskRepository } from './ITaskRepository';
export type { IUserRepository } from './IUserRepository';

export type {
  CreateTaskDTO as ServiceCreateTaskDTO,
  UpdateTaskDTO as ServiceUpdateTaskDTO,
} from './ITaskService';

export type {
  CreateTaskDTO as RepoCreateTaskDTO,
  UpdateTaskDTO as RepoUpdateTaskDTO,
} from './ITaskRepository';

export type { CreateUserDTO } from './IUserRepository';
export type { RegisterDTO, LoginDTO, AuthResponse } from './IAuthService';
