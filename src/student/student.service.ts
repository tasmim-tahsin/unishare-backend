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
    
//creat student
createStudent(student: StudentEntity): Promise<StudentEntity> {
    return this.studentRepository.save(student);
  }

  // Update Status 
  updateStatus(id: number, status: string): Promise<any> {
    return this.studentRepository.update(id, { status });
  }

  //  Get Inactive 
  getInactiveStudents(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      where: { status: 'inactive' },
    });
  }

  //  Get Older Than 40 
  getStudentsOver40(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      select: {
      fullname: true,
      age: true,
    },
      where: { age: MoreThan(40) },
    });
  

  }


//only fullname and age

getSelected() {
   return this.studentRepository.find({
    select: {
      fullname: true,
      age: true,
    },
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
      
 //getSelectedData() {
//   return this.studentRepository.find({
//     select: {
//       fullname: true,
//       age: true,
//     },
//   });

  
  

 

  

  
