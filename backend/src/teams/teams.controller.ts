import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TeamsService } from './teams.service';
import { TeamStoreDto } from './dto/team-store.dto';
import { DestroyMassDto } from './dto/destroy-mass.dto';

/**
 * Route shapes mirror the original routes/web.php exactly (including the
 * non-RESTful `/store`, `/destroy` and `/{id}/destroy` paths). The literal
 * `store`/`destroy` routes are declared before `:id` so they take precedence.
 */
@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Get()
  async index() {
    return { data: await this.teamsService.findAll() };
  }

  @Post('store')
  async store(@Body() dto: TeamStoreDto) {
    const team = await this.teamsService.create(dto);
    return { status: true, created: true, data: { id: team.id } };
  }

  @Post('destroy')
  async destroyMass(@Body() dto: DestroyMassDto) {
    await this.teamsService.removeMany(dto.ids);
    return { status: true };
  }

  @Get(':id')
  async show(@Param('id') id: string) {
    return { data: await this.teamsService.findOne(Number(id)) };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: TeamStoreDto) {
    const team = await this.teamsService.update(Number(id), dto);
    return { status: true, data: team };
  }

  @Delete(':id/destroy')
  async destroy(@Param('id') id: string) {
    await this.teamsService.remove(Number(id));
    return { status: true };
  }
}
