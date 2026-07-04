import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateFilesTable1704000000002 implements MigrationInterface {
  name = 'CreateFilesTable1704000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'files',
        columns: [
          {
            name: 'id',
            type: 'bigint',
            unsigned: true,
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'file', type: 'varchar', length: '255' },
          { name: 'name', type: 'varchar', length: '255', isNullable: true },
          { name: 'mime', type: 'varchar', length: '255', isNullable: true },
          { name: 'size', type: 'bigint', unsigned: true, isNullable: true },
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
    await queryRunner.dropTable('files');
  }
}
