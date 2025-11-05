import { Controller, Post, Body ,Get, Param } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreatStudentDto } from './student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post('register')
  register(@Body() body: CreatStudentDto ) {
    return this.studentService.register(body);
  }
   @Get(':id')
getStudentById(@Param('id') id: string) {
  return this.studentService.getStudentById(id); 
}

}
  

