import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminModule } from './modules/admin/admin.module';
import { SupportModule } from './modules/support/support.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || '123456',
      database: process.env.DB_DATABASE || 'demo_ai',
      entities: [__dirname + '/**/*.entity.{js,ts}'],
      migrations: [__dirname + '/database/migration/*.{js,ts}'],
      synchronize: false,
      logging: process.env.NODE_ENV === 'development',
      // Additional connection options for better compatibility
      extra: {
        trustServerCertificate: true,
      },
    }),
    AdminModule,
    SupportModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
