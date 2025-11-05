import { Injectable } from '@nestjs/common';

import { CreatStudentDto } from './student.dto';
@Injectable()
export class StudentService {
  getStudentById(id: string) {
      throw new Error('Method not implemented.');
  }
  
  register(student: CreatStudentDto ) {
    return {
      message: 'Student registered successfully',
      student: {
        name: student.name,
        email: student.email,
        password: student.password,
      },
    };
  }
 getStudentById(id: string): CreatStudentDto {
  return {
      name: 'Mock Student',
      email: `student${id}@example.com`,
      password: 'hidden', // you can mask or hide passwords in real apps
    };
  }















  
}
  

    

