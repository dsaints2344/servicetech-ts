import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { File } from '../entities/file.entity';
import { UsersService } from './users.service';
import { CurrentUserController } from './current-user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, File])],
  controllers: [CurrentUserController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
