import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';


@Entity('student')
export class StudentEntity {

  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100 })
  fullname: string;

  @Column({ type: 'int', unsigned: true, default: 0 })
  age: number;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive'],
    default: 'active'
  })
  status: string;




  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  password: string;

  @Column({ nullable: true })
  phoneNumber: string;


  @Column({ nullable: true })
  department: string;

  @Column({ type: 'int', nullable: true })
  semester: number;

  @Column({ type: 'enum', enum: ['male', 'female'], nullable: true })
  gender: string;
}



