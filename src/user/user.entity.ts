import { AdminEntity } from "src/admin/admin.entity";
import { Admin, Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
// @Entity()
// export class User{
//     @PrimaryGeneratedColumn()
//     id:string;
//     @Column()
//     fullName:string;
//     @Column()
//     email:string
//     @Column()
//     password:string;
//     @Column({type:'bigint',unsigned:true})
//     phone:number;
//     @Column()
//     isActive:boolean;

//     @OneToOne(() => User, user => user.user)
//     user: User;
// }

// export enum UserRole {
//   ADMIN = 'ADMIN',
//   MODERATOR = 'MODERATOR',
//   STUDENT = 'STUDENT',
//   CONTRIBUTOR = 'CONTRIBUTOR',
// }

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: string;

  // @Column({ type: 'enum', enum: UserRole, nullable: false })
  // role: UserRole;

  @Column({ nullable: true })
  fullName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'bigint', nullable: true })
  phone: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // @OneToOne(() => User, user => user.user)
  // user: User;
  @OneToOne(() => AdminEntity, admin => admin.user)
  admin: AdminEntity;
}