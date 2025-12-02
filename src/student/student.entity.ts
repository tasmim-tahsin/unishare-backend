import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { CourseEntity } from './moderator/course.entity';

@Entity('student')
export class StudentEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  fullname: string;

  @Column()
  age: number;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive'],
    default: 'active'
  })
  status: string;

  @Column({ nullable: true, unique: true })
  email: string;

  // @Column({ nullable: true })
  // password: string;

  // @Column({ nullable: true })
  // phoneNumber: string;

  @Column({ nullable: true })
  department: string;

  // @Column({ nullable: true })
  // semester: number;

  @Column({ type: 'enum', enum: ['male', 'female'], nullable: true })
  gender: string;

  @OneToMany(() => CourseEntity, (course: CourseEntity) => course.student, { cascade: true })
  courses: CourseEntity[];
}
