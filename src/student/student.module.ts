import { Module } from '@nestjs/common';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';
import {StudentEntity } from "./student.entity";
import { TypeOrmModule } from "@nestjs/typeorm";


@Module({
  imports: [ TypeOrmModule.forFeature([StudentEntity]),],

  controllers: [StudentController],
  providers: [StudentService]
})
export class StudentModule {}
