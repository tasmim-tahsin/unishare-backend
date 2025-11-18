import { Injectable } from '@nestjs/common';
import { UserDto } from './student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { StudentEntity } from './student.entity';

import { MoreThan, Repository } from 'typeorm';



@Injectable()
export class StudentService {

constructor(@InjectRepository(StudentEntity) private studentRepository:Repository<StudentEntity>){}

  
registerUser(student: UserDto )  {
    return this.studentRepository.save(student);
    } ;

createStudent(student: StudentEntity): Promise<StudentEntity> {
    return this.studentRepository.save(student);
  }

  // 2. Update Status (Matches slide: updateUser)
  updateStatus(id: number, status: string): Promise<any> {
    return this.studentRepository.update(id, { status });
  }

  // 3. Get Inactive Students (Matches slide: find options)
  getInactiveStudents(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      where: { status: 'inactive' },
    });
  }

  // 4. Get Students Older Than 40 (Matches slide: Using MoreThan)
  getStudentsOver40(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      where: { age: MoreThan(40) },
    });
  }




 }
    
// loginUser(email: string, password: string) {
//     // For now, just return a dummy login response
//     if (email === 'dummy@aiub.edu' && password === 'Password1') {
//       return {
//         message: 'Login successful',
//         token: 'dummy-jwt-token',
//       };
//     } else {
//       return { message: 'Invalid email or password' };
//     }
//   }


  
// getStudentById(id: string): registerdto 
//{
  //return :Studentdto 
  //}
      
   
  

 

  

  
