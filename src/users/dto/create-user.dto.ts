import { IsString } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Login is required and must be a string' })
  login: string;

  @IsString({ message: 'Password is required and must be a string' })
  password: string;
}
