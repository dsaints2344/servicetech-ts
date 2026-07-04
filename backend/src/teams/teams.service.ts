import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from '../entities/team.entity';
import { TeamStoreDto } from './dto/team-store.dto';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team) private readonly teams: Repository<Team>,
  ) {}

  findAll(): Promise<Team[]> {
    return this.teams.find();
  }

  findOne(id: number): Promise<Team | null> {
    return this.teams.findOne({ where: { id } });
  }

  async create(dto: TeamStoreDto): Promise<Team> {
    const team = this.teams.create({
      name: dto.name,
      email: dto.email,
      telephone: dto.telephone,
      route: dto.route,
      joined_date: dto.joined_date ? this.toDateString(dto.joined_date) : null,
    });
    return this.teams.save(team);
  }

  async update(id: number, dto: TeamStoreDto): Promise<Team> {
    const team = await this.findOne(id);
    if (!team) {
      throw new NotFoundException();
    }

    team.name = dto.name;
    team.email = dto.email;
    team.telephone = dto.telephone;
    team.route = dto.route;
    if (dto.joined_date) {
      team.joined_date = this.toDateString(dto.joined_date);
    }

    return this.teams.save(team);
  }

  /** Soft delete, mirroring Eloquent SoftDeletes on the Team model. */
  async remove(id: number): Promise<void> {
    await this.teams.softDelete(id);
  }

  async removeMany(ids: number[]): Promise<void> {
    await this.teams.softDelete(ids);
  }

  /** Normalises an incoming date to YYYY-MM-DD, mirroring Carbon::parse(). */
  private toDateString(value: string): string {
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : date.toISOString().slice(0, 10);
  }
}
