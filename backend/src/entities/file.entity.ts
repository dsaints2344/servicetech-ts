import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Expose, Transform } from 'class-transformer';
import { bigintTransformer } from '../common/transformers';

@Entity({ name: 'files' })
export class File {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  @Transform(({ value }) => (value == null ? value : Number(value)))
  id: number;

  @Column({ type: 'varchar', length: 255 })
  file: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  mime: string | null;

  @Column({
    type: 'bigint',
    unsigned: true,
    nullable: true,
    transformer: bigintTransformer,
  })
  size: number | null;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  /** Mirrors Laravel File::getUrlAttribute() ($appends = ['url']). */
  @Expose()
  get url(): string | null {
    return this.file ? `/storage/${this.file}` : null;
  }
}
