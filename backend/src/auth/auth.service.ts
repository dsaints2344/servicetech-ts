import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);

    // Laravel stored bcrypt hashes with the `$2y$` prefix; bcryptjs verifies
    // them transparently, so existing passwords keep working.
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException(
        'These credentials do not match our records.',
      );
    }

    // Mirrors User::isSuspended() — inactive accounts cannot authenticate.
    if (!user.active) {
      throw new UnauthorizedException('This account has been suspended.');
    }

    const token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });
    return { status: true, token, user };
  }
}
