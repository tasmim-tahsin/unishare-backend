import { Controller, Post, Body, Get, Param, Patch, Put, Delete, Query, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { StudentService } from './student.service';
import { UserDto } from './student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  // Register / Create Student
  @Post('create')
  createStudent(@Body() student: UserDto) {
    return this.studentService.registerUser(student);
  }

  // Update Status
  @Patch('status/:id')
  changeStatus(@Param('id') id: number, @Body('status') status: string) {
    return this.studentService.updateStatus(id, status);
  }

  // Get Inactive Students
  @Get('inactive')
  findInactive() {
    return this.studentService.getInactiveStudents();
  }

  // Get Students Older Than 40
  @Get('older40')
  findOlderThan40() {
    return this.studentService.getStudentsOver40();
  }

  // Get Student by ID
  @Get(':id')
  getStudentById(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.getStudentById(id);
  }

  // Update Student
  @Put('update/:id')
  updateStudent(@Param('id', ParseIntPipe) id: number, @Body() updatedData: Partial<UserDto>) {
    return this.studentService.updateStudent(id, updatedData);
  }

  // Delete Student
  @Delete('delete/:id')
  deleteStudent(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.deleteStudent(id);
  }

  // Get Students by Department
  @Get('department/:dept')
  getByDepartment(@Param('dept') dept: string) {
    return this.studentService.getStudentsByDepartment(dept);
  }
}
