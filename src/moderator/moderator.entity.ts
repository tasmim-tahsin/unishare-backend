import { StudentEntity } from "src/student/student.entity";
import {BeforeInsert, Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity("moderator")
export class ModeratorEntity{
    @PrimaryGeneratedColumn()
    id: number;
  
   
    
  
    @Column()
    name: string;
  
    @Column()
    email: string;
  
    @Column()
    password: string;
  
    @Column({ name: 'phone_number' })
    phoneNumber: string;

    @Column({ name: 'file_name', nullable: false })
    fileName: string;
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  
    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    //OneTOManyRelationship 
    @OneToMany(()=>StudentEntity, student=>student.moderator, {cascade: true})
    student: StudentEntity[];

}

//LabTask-3
@Entity("User")
export class UserEntity{
    @PrimaryColumn()
    id: number;

    @BeforeInsert()
    generateId() {
      this.id = Math.floor(Math.random() * 10000);
    }

    @Column({type: 'varchar', length:100, unique: true})
    username: string;

    @Column({ type: 'varchar', length: 150 })
    fullName: string;

    @Column({ type: 'boolean', default: false })
    isActive: boolean;
    
}