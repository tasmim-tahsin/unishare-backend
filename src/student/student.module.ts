import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentEntity } from './student.entity';
import { CourseEntity } from './moderator/course.entity';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([StudentEntity, CourseEntity]), // Now both entities are included
  ],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule { }
