import { IsEmail, IsNotEmpty, MinLength } from "class-validator";
import { AdminEntity } from "src/admin/admin.entity";
import { Admin, Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany, ManyToMany } from "typeorm";
import { Resource } from "src/resource/resource.entity";

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'full_name' })
  @IsNotEmpty({ message: 'Full name is required' })
  fullName: string;

  @Column({ unique: true })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @Column()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  @Column({
    name: 'user_type',
    type: 'enum',
    enum: ['student', 'contributor', 'admin', 'moderator'],
    default: 'student'
  })
  userType: 'student' | 'contributor' | 'admin' | 'moderator';

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  // // @OneToOne(() => User, user => user.user)
  // // user: User;
  // @OneToOne(() => AdminEntity, admin => admin.user)
  // admin: AdminEntity;

  @OneToOne(
    ()=>AdminEntity,
    (admin)=>admin.user,
    {
      nullable:true
    }
  )
  admin:AdminEntity;

  @OneToMany(() => Resource, (resource) => resource.uploader, {
    cascade: true,
  })
  resources: Resource[];

  @ManyToMany(() => Resource, (resource) => resource.savedByUsers, {
    cascade: true,
  })
  savedResources: Resource[];

}