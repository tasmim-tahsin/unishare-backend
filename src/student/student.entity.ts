import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';


@Entity("student")
export class StudentEntity{
@PrimaryGeneratedColumn({ type: 'int'})
id: number;

@Column({ type: 'varchar' ,length: 100})
fullname: string;

 @Column({ type: 'varchar' ,length:100})
 email: string;


@Column({type: 'varchar' , length:100})
 password: string;


 @Column()
phoneNumber: string;



//@Column({type:'int' })
//age:number;

//@Column({ type:'boolean'})
//status:boolean


}

