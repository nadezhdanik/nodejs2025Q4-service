import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { db } from 'src/data/store';
import { randomUUID } from 'node:crypto';
import { UserEntity } from './entities/user.entity';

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
}
