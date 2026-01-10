import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ModeratorEntity } from 'src/moderator/moderator.entity';
import { User } from 'src/user/user.entity';
import { Entity, Column, PrimaryColumn, BeforeInsert, OneToMany, OneToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity("admin")
export class AdminEntity {
  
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

  // @OneToMany(() => ModeratorEntity, moderator => moderator.admin, { cascade: true })
  // moderators: ModeratorEntity[];

  // // @OneToOne(() => User, user => user.user, { cascade: true })
  // // @JoinColumn()
  // // user: User;

  // @OneToOne(() => User, user => user.admin, { onDelete: 'CASCADE' })
  // @JoinColumn()
  // user: User;

  // @OneToOne(() => ModeratorEntity, moderator => moderator.admin)
  // moderator: ModeratorEntity;

  @OneToOne(
    ()=> User,
    (user) => user.admin,
    {cascade:true}

  )
  @JoinColumn()
  user :User;
  
}


