import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || '123456',
  database: process.env.DB_DATABASE || 'demo_ai',
  entities: [__dirname + '/src/**/*.entity.{js,ts}'],
  migrations: [__dirname + '/src/database/migration/*.{js,ts}'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  // Additional connection options for better compatibility
  extra: {
    trustServerCertificate: true,
  },
});
