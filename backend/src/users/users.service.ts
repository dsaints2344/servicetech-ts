import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../entities/user.entity';
import { File } from '../entities/file.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.users.findOne({ where: { email } });
  }

  findById(id: number, withFile = false): Promise<User | null> {
    return this.users.findOne({
      where: { id },
      relations: withFile ? ['file'] : [],
    });
  }

  async getProfile(id: number): Promise<User> {
    const user = await this.findById(id, true);
    if (!user) {
      throw new NotFoundException();
    }
    return user;
  }

  /** Mirrors CurrentUserController::update() (name/email + optional file_id). */
  async updateProfile(id: number, dto: UpdateProfileDto): Promise<User> {
    const user = await this.getProfile(id);

    if (dto.name !== undefined) user.name = dto.name;
    if (dto.email !== undefined) user.email = dto.email;
    if (dto.file_id !== undefined && dto.file_id !== null) {
      user.file = { id: dto.file_id } as File;
    }

    await this.users.save(user);
    return this.getProfile(id);
  }

  /** Mirrors CurrentUserController::updatePassword() + PasswordUpdateRequest. */
  async updatePassword(id: number, dto: UpdatePasswordDto): Promise<void> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException();
    }

    if (!(await bcrypt.compare(dto.password_current, user.password))) {
      throw new BadRequestException('Your current password is incorrect.');
    }

    if (dto.password !== dto.password_confirmation) {
      throw new BadRequestException(
        'The password confirmation does not match.',
      );
    }

    user.password = await bcrypt.hash(dto.password, 10);
    await this.users.save(user);
  }
}
