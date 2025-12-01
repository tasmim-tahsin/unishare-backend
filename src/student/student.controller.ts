import { Controller, Post, Body, Get, Param, Patch, Put, Delete } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentEntity } from './student.entity';
//import {UserDto } from './student.dto';
//import { FileInterceptor } from '@nestjs/platform-express';
//import { MulterError ,diskStorage  } from 'multer';


@Controller('student')
export class StudentController {
  userService: any;
  constructor(private readonly studentService: StudentService) { }


  // Create student
  @Post('create')
  async createStudent(@Body() student: StudentEntity) {
    return this.studentService.createStudent(student);
  }
  // Update Status
  @Patch('status/:id')
  changeStatus(
    @Param('id') id: number,
    @Body('status') status: string,
  ) {
    return this.studentService.updateStatus(id, status);
  }

  //  Get Inactive Students
  @Get('inactive')
  findInactive() {
    return this.studentService.getInactiveStudents();
  }

  //  Get Students Older Than 40
  @Get('older40')
  findOlderThan40() {
    return this.studentService.getStudentsOver40();
  }



  // Get Student By ID
  @Get(':id')
  getStudentById(@Param('id') id: number) {
    return this.studentService.getStudentById(id);
  }

  // Update Student (Full Update)
  @Put('update/:id')
  updateStudent(
    @Param('id') id: number,
    @Body() updatedData: Partial<StudentEntity>
  ) {
    return this.studentService.updateStudent(id, updatedData);
  }

  // Delete Student
  @Delete('delete/:id')
  deleteStudent(@Param('id') id: number) {
    return this.studentService.deleteStudent(id);
  }



  //Get students by department
  @Get('department/:dept')
  getByDepartment(@Param('dept') dept: string) {
    return this.studentService.getStudentsByDepartment(dept);
  }













}















// ----------------------
// Fetch Uploaded File
// ----------------------
// @Get('getfile/:name')
// getFile(@Param('name') name: string, @Res() res: Response) {
//   res.sendFile(name, { root: './uploads' });
// }






// function diskStorage(arg0: {
//   destination: string; // Folder for saving files
//   filename: (req: any, file: any, cb: any) => void;
// }): any {
//   throw new Error('Function not implemented.');
// }
