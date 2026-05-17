import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import UserRepository from '../repositories/UserRepository';
import { UserAlreadyExistsError, UserNotFoundError, InvalidPasswordError } from '../errors';
import { AppConfig } from '../config/app.config';

interface RegisterDTO {
  name: string;
  email: string;
  password: string;
}

interface LoginDTO {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

class AuthService {
  private userRepository: UserRepository;
  private jwtSecret: string;
  private jwtExpiresIn: string;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
    this.jwtSecret = AppConfig.jwt.secret;
    this.jwtExpiresIn = AppConfig.jwt.expiresIn;
  }

  async register(registerData: RegisterDTO): Promise<AuthResponse> {
    const { name, email, password } = registerData;

    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new UserAlreadyExistsError('A user with this email already exists');
    }

    const user = await this.userRepository.create({
      name,
      email,
      password_hash: password,
    });

    const token = this.signToken(user.id, user.email);

    return {
      token,
      user: user.toSafeObject(),
    };
  }

  async login(loginData: LoginDTO): Promise<AuthResponse> {
    const { email, password } = loginData;

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UserNotFoundError('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new InvalidPasswordError('Invalid email or password');
    }

    const token = this.signToken(user.id, user.email);

    return {
      token,
      user: user.toSafeObject(),
    };
  }

  private signToken(id: number, email: string): string {
    return jwt.sign(
      { id, email },
      this.jwtSecret,
      { expiresIn: this.jwtExpiresIn } as SignOptions
    );
  }
}

export default AuthService;
export type { RegisterDTO, LoginDTO, AuthResponse };
