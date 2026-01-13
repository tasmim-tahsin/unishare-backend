import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { ResourceModule } from './resource/resource.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
    AuthModule, TypeOrmModule.forRoot(
   {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'tahsin1122',
    database: 'unishare',
    autoLoadEntities: true,
    synchronize: true,
  }),
  UserModule,
  ResourceModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}