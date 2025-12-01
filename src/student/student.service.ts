// student.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { StudentEntity } from './student.entity';
import { UserDto } from './student.dto';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(StudentEntity)
    private studentRepository: Repository<StudentEntity>,
  ) { }

  // ----------------------------
  // Register / Create Student
  // ----------------------------
  registerUser(student: UserDto): Promise<StudentEntity> {
    return this.studentRepository.save(student);
  }

  // ----------------------------
  // Update Status
  // ----------------------------
  updateStatus(id: number, status: string): Promise<any> {
    return this.studentRepository.update(id, { status });
  }

  // ----------------------------
  // Get Inactive Students
  // ----------------------------
  getInactiveStudents(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      where: { status: 'inactive' },
    });
  }

  // ----------------------------
  // Get Students Older Than 40
  // ----------------------------
  getStudentsOver40(): Promise<StudentEntity[]> {
    return this.studentRepository.find({
      select: {
        fullname: true,
        age: true,
      },
      where: { age: MoreThan(40) },
    });
  }

  // ----------------------------
  // Get Student By ID
  // ----------------------------
  getStudentById(id: number): Promise<StudentEntity | null> {
    return this.studentRepository.findOne({ where: { id } });
  }

  // ----------------------------
  // Update Student (Full Update)
  // ----------------------------
  updateStudent(id: number, updatedData: Partial<StudentEntity>): Promise<any> {
    return this.studentRepository.update(id, updatedData);
  }

  // ----------------------------
  // Delete Student
  // ----------------------------
  deleteStudent(id: number): Promise<any> {
    return this.studentRepository.delete(id);
  }

  // ----------------------------
  // Get Students By Department
  // ----------------------------
  getStudentsByDepartment(department: string): Promise<StudentEntity[]> {

    return this.studentRepository.find({ where: { department } });
  }
}
