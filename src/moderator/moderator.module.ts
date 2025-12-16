import { Module } from '@nestjs/common';
import { ModeratorController } from './moderator.controller';
import { ModeratorService } from './moderator.service';
import { ModeratorEntity, UserEntity } from './moderator.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentEntity } from 'src/student/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ModeratorEntity, UserEntity, StudentEntity])],
  controllers: [ModeratorController],
  providers: [ModeratorService]
})
export class ModeratorModule {}
