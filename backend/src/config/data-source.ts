import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from '../entities/user.entity';
import { Team } from '../entities/team.entity';
import { File } from '../entities/file.entity';
import { CreateUsersTable1704000000000 } from '../migrations/1704000000000-CreateUsersTable';
import { CreatePasswordResetsTable1704000000001 } from '../migrations/1704000000001-CreatePasswordResetsTable';
import { CreateFilesTable1704000000002 } from '../migrations/1704000000002-CreateFilesTable';
import { CreateTeamsTable1704000000003 } from '../migrations/1704000000003-CreateTeamsTable';

export const dataSourceOptions: DataSourceOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || 'servicetech',
  charset: 'utf8mb4_unicode_ci',
  entities: [User, Team, File],
  migrations: [
    CreateUsersTable1704000000000,
    CreatePasswordResetsTable1704000000001,
    CreateFilesTable1704000000002,
    CreateTeamsTable1704000000003,
  ],
  synchronize: false,
  logging: false,
};

export const AppDataSource = new DataSource(dataSourceOptions);
export default AppDataSource;
