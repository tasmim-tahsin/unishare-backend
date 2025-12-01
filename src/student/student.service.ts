import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { StudentEntity } from './student.entity';
import { UserDto } from './student.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(StudentEntity)
    private studentRepository: Repository<StudentEntity>,
  ) { }

  // Register User
  registerUser(student: UserDto) {
    return this.studentRepository.save(student);
  }

  // Create student
  createStudent(student: StudentEntity): Promise<StudentEntity> {
    return this.studentRepository.save(student);
  }

  // Update Status 
  updateStatus(id: number, status: string): Promise<any> {
    return this.studentRepository.update(id, { status });
  }

  // Get Inactive
  getInactiveStudents(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      where: { status: 'inactive' },
    });
  }

  // Get students older than 40
  getStudentsOver40(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      select: {
        fullname: true,
        age: true,
      },
      where: { age: MoreThan(40) },
    });
  }

  // ------------------------
  // New three methods
  // ------------------------

  // Get student by ID
  getStudentById(id: number): Promise<StudentEntity | null> {
    return this.studentRepository.findOne({ where: { id } });
  }

  // Update student (PUT)
  updateStudent(id: number, updatedData: Partial<StudentEntity>): Promise<any> {
    return this.studentRepository.update(id, updatedData);
  }

  // Delete student
  deleteStudent(id: number): Promise<any> {
    return this.studentRepository.delete(id);
  }
  //Find by Department
  getStudentsByDepartment(department: string): Promise<StudentEntity[]> {
    return this.studentRepository.find({ where: { department } });
  }




}
