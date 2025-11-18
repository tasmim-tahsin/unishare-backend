import {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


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

}