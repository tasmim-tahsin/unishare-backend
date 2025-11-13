import { Injectable } from '@nestjs/common';
import { UserDto } from './student.dto';

@Injectable()
export class StudentService {
  
  registerUser(student: UserDto ) {
    return {
      message: 'Student registered successfully',
      student: student,
    } ;
    }
    
loginUser(email: string, password: string) {
    // For now, just return a dummy login response
    if (email === 'dummy@aiub.edu' && password === 'Password1') {
      return {
        message: 'Login successful',
        token: 'dummy-jwt-token',
      };
    } else {
      return { message: 'Invalid email or password' };
    }
  }


  }
// getStudentById(id: string): registerdto 
//{
  //return :Studentdto 
  //}
      
   
  

 

  

  
