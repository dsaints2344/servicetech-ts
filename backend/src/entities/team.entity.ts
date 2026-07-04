import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude, Expose, Transform } from 'class-transformer';
import { toFormattedDateString, toMmDdYyyy } from '../common/dates';

@Entity({ name: 'teams' })
export class Team {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  @Transform(({ value }) => (value == null ? value : Number(value)))
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  telephone: string | null;

  @Column({ name: 'joined_date', type: 'date', nullable: true })
  joined_date: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  route: string | null;

  /** Hidden in JSON, mirroring Team::$hidden = ['created_at', 'updated_at']. */
  @Exclude()
  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @Exclude()
  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deleted_at: Date | null;

  /** Mirrors Team::getCreatedAttribute() ($appends = ['created']). */
  @Expose()
  get created(): string | null {
    return this.created_at ? toFormattedDateString(this.created_at) : null;
  }

  /** Mirrors Team::getCreatedMmDdYyyyAttribute() (available on demand). */
  get created_mm_dd_yyyy(): string | null {
    return this.created_at ? toMmDdYyyy(this.created_at) : null;
  }
}
