import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUsersTable1704000000000 implements MigrationInterface {
  name = 'CreateUsersTable1704000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'bigint',
            unsigned: true,
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'name', type: 'varchar', length: '255' },
          { name: 'email', type: 'varchar', length: '255', isUnique: true },
          { name: 'email_verified_at', type: 'timestamp', isNullable: true },
          { name: 'password', type: 'varchar', length: '255' },
          {
            name: 'remember_token',
            type: 'varchar',
            length: '100',
            isNullable: true,
          },
          { name: 'active', type: 'tinyint', width: 1, default: 1 },
          { name: 'isAdmin', type: 'tinyint', width: 1, default: 1 },
          // Not present in the original 2014 migration, but required by the
          // User model (belongsTo File) and CurrentUserController; the live DB
          // clearly carried it. Added as a plain nullable FK column (no DB-level
          // constraint, matching Laravel's convention here).
          { name: 'file_id', type: 'bigint', unsigned: true, isNullable: true },
          {
            name: 'created_at',
            type: 'timestamp',
            isNullable: true,
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            isNullable: true,
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users');
  }
}
