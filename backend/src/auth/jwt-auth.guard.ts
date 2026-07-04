import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/** Replaces Laravel's `auth` (session) middleware with a stateless JWT guard. */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
