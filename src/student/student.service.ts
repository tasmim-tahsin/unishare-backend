import { Injectable } from '@nestjs/common';
import { UserDto } from './student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { StudentEntity } from './student.entity';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { StudentEntity } from './student.entity'; // change this to your entity class
import { Repository } from 'typeorm';



@Injectable()
export class StudentService {

constructor(@InjectRepository(StudentEntity) private studentRepository:Repository<StudentEntity>){}

  
  
  registerUser(student: UserDto )  {
    return this.studentRepository.save(student);
    } ;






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
      
   
  

 

  

  
