import { ArrayNotEmpty, IsArray, IsInt } from 'class-validator';

/** Mirrors the `ids => required|array` rule in TeamsController::destroyMass(). */
export class DestroyMassDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  ids: number[];
}
