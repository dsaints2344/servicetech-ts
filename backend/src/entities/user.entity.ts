import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude, Expose, Transform } from 'class-transformer';
import { File } from './file.entity';
import { toFormattedDateString, toMmDdYyyy } from '../common/dates';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  @Transform(({ value }) => (value == null ? value : Number(value)))
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ name: 'email_verified_at', type: 'timestamp', nullable: true })
  email_verified_at: Date | null;

  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Exclude()
  @Column({
    name: 'remember_token',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  remember_token: string | null;

  @Column({ type: 'boolean', default: true })
  active: boolean;

  @Column({ name: 'isAdmin', type: 'boolean', default: true })
  isAdmin: boolean;

  @ManyToOne(() => File, { nullable: true })
  @JoinColumn({ name: 'file_id' })
  file: File | null;

  @Transform(({ value }) => (value == null ? value : Number(value)))
  @RelationId((user: User) => user.file)
  file_id: number | null;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  /** Mirrors User::getAvatarAttribute() via AvatarProcessor::get(). */
  @Expose()
  get avatar(): string | null {
    if (!this.file) {
      if (this.name) {
        const cleaned = this.name.replace(/[^a-z0-9 _.-]+/gi, '');
        return `https://avatars.dicebear.com/v2/initials/${cleaned}.svg`;
      }
      return null;
    }
    return this.file.url;
  }

  /** Mirrors User::getAvatarFilenameAttribute(). */
  @Expose()
  get avatar_filename(): string | null {
    return this.file ? this.file.name : null;
  }

  /** Mirrors User::getCreatedAttribute() (Carbon toFormattedDateString). */
  @Expose()
  get created(): string | null {
    return this.created_at ? toFormattedDateString(this.created_at) : null;
  }

  /** Mirrors User::getCreatedMmDdYyyyAttribute(). */
  @Expose()
  get created_mm_dd_yyyy(): string | null {
    return this.created_at ? toMmDdYyyy(this.created_at) : null;
  }
}
