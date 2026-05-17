import { User } from '../domain/entities/User';
import UserModel from '../models/User';

export interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

export class UserMapper {
  static toDomain(model: UserModel): User {
    return new User(
      model.id,
      model.name,
      model.email,
      model.password_hash,
      model.created_at,
      model.updated_at
    );
  }

  static toModel(entity: User): UserAttributes {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email,
      password_hash: entity.passwordHash,
      created_at: entity.createdAt,
      updated_at: entity.updatedAt,
    };
  }

  static toDomainList(models: UserModel[]): User[] {
    return models.map((model) => this.toDomain(model));
  }
}
