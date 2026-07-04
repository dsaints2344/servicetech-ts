import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

/** Mirrors Laravel TeamStoreRequest validation rules. */
export class TeamStoreDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  telephone: string;

  @IsNotEmpty()
  @IsString()
  route: string;

  @IsOptional()
  @IsString()
  joined_date?: string;
}
