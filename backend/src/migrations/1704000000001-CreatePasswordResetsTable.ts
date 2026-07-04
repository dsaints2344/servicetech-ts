import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreatePasswordResetsTable1704000000001 implements MigrationInterface {
  name = 'CreatePasswordResetsTable1704000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'password_resets',
        columns: [
          { name: 'email', type: 'varchar', length: '255' },
          { name: 'token', type: 'varchar', length: '255' },
          { name: 'created_at', type: 'timestamp', isNullable: true },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'password_resets',
      new TableIndex({
        name: 'password_resets_email_index',
        columnNames: ['email'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('password_resets');
  }
}
