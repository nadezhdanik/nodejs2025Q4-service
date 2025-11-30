import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { db } from 'src/data/store';
import { randomUUID } from 'node:crypto';
import { UserEntity } from './entities/user.entity';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UsersService {
  findAll() {
    return db.users.map((user) => new UserEntity(user));
  }

  findById(id: string) {
    const user = db.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(`User not found`);
    }

    return new UserEntity(user);
  }

  createUser(dto: CreateUserDto) {
    const { login, password } = dto;
    const now = Date.now();
    const uuid = randomUUID();

    const user = {
      id: uuid,
      login,
      password,
      version: 1,
      createdAt: now,
      updatedAt: now,
    };

    db.users.push(user);

    return new UserEntity(user);
  }

  updatePassword(id: string, dto: UpdatePasswordDto) {
    const { oldPassword, newPassword } = dto;
    const index = db.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    const user = db.users[index];

    if (user.password !== oldPassword) {
      throw new ForbiddenException('Old password is incorrect');
    }

    const updatedUser = {
      ...user,
      password: newPassword,
      version: user.version + 1,
      updatedAt: Date.now(),
    };

    db.users[index] = updatedUser;

    return new UserEntity(updatedUser);
  }

  deleteUser(id: string) {
    const index = db.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException(`User not found`);
    }

    db.users.splice(index, 1);
  }
}
