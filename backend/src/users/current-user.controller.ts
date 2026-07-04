import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@UseGuards(JwtAuthGuard)
@Controller('user')
export class CurrentUserController {
  constructor(private readonly usersService: UsersService) {}

  /** GET /api/user — mirrors CurrentUserController::show(). */
  @Get()
  async show(@Req() req) {
    const data = await this.usersService.getProfile(req.user.id);
    return { data };
  }

  /** PATCH /api/user — mirrors CurrentUserController::update(). */
  @Patch()
  async update(@Req() req, @Body() dto: UpdateProfileDto) {
    const data = await this.usersService.updateProfile(req.user.id, dto);
    return { data };
  }

  /** PATCH /api/user/password — mirrors CurrentUserController::updatePassword(). */
  @Patch('password')
  async updatePassword(@Req() req, @Body() dto: UpdatePasswordDto) {
    await this.usersService.updatePassword(req.user.id, dto);
    return { status: true };
  }
}
