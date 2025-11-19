import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';


@Entity('student')
export class StudentEntity{

@PrimaryGeneratedColumn({ unsigned: true })
id: number;

@Column({ type: 'varchar' ,length: 100})
fullname: string;

 @Column({ type: 'int', unsigned: true ,default: 0 })
   age: number;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive'],
    default: 'active'})
  status: string ;




//  @Column({ type: 'varchar' ,length:100})
//  email: string;

// @Column({type: 'varchar' , length:100})
//  password: string;

//  @Column()
// phoneNumber: string;

//@Column({ type:'boolean'})
//status:boolean


}



