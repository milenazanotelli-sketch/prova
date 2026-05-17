import { User as UserModel } from '../models';
import { User } from '../domain/entities/User';
import { UserMapper } from '../mappers/UserMapper';
import { CreateUserDTO } from '../interfaces/IUserRepository';

class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ where: { email } });
    return user ? UserMapper.toDomain(user) : null;
  }

  async findById(id: number): Promise<User | null> {
    const user = await UserModel.findByPk(id);
    return user ? UserMapper.toDomain(user) : null;
  }

  async create(userData: CreateUserDTO): Promise<User> {
    const user = await UserModel.create(userData);
    return UserMapper.toDomain(user);
  }
}

export default UserRepository;
