// student.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { StudentEntity } from './student.entity';
import { UserDto } from './student.dto';
import { CourseEntity } from './moderator/course.entity';

@Injectable()
export class StudentService {
  CreateCourseWithStudent(studentId: number, courseData: { courseName: string; credit: number; }) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(StudentEntity)
    private studentRepository: Repository<StudentEntity>,

    @InjectRepository(CourseEntity)
    private courseRepository: Repository<CourseEntity>,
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


  createCourseWithStudent(
    studentId: number,
    courseData: { courseName: string; credit: number },
  ): Promise<CourseEntity> {
    return this.studentRepository.findOne({ where: { id: studentId } })
      .then(student => {
        if (!student) {
          // throw NestJS exception inside the Promise
          throw new NotFoundException('Student not found');
        }

        const course = this.courseRepository.create({
          ...courseData,
          student,
        });

        return this.courseRepository.save(course);
      });
  }




  ///----Routes----

  // Get all courses of a student
  getCoursesByStudent(studentId: number) {
    return this.courseRepository.find({
      where: { student: { id: studentId } },
    });
  }

  // Update a course
  updateCourse(courseId: number, data: Partial<CourseEntity>) {
    return this.courseRepository.update(courseId, data);
  }

  // Delete a course (optional)
  deleteCourse(courseId: number) {
    return this.courseRepository.delete(courseId);
  }

}
