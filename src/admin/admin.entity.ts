import { ModeratorEntity } from 'src/moderator/moderator.entity';
import { User } from 'src/user/user.entity';
import { Entity, Column, PrimaryColumn, BeforeInsert, OneToMany, OneToOne, JoinColumn } from 'typeorm';
@Entity("admin")
export class AdminEntity {
  
  @PrimaryColumn()
  id: string;

  @BeforeInsert()
  generateId() {
    this.id = Math.floor(Math.random() * 10000).toString();
  }

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  fullName: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ type: 'bigint', unsigned: true })
  phone: number;

  @OneToMany(() => ModeratorEntity, moderator => moderator.admin, { cascade: true })
  moderators: ModeratorEntity[];

  // @OneToOne(() => User, user => user.user, { cascade: true })
  // @JoinColumn()
  // user: User;

  @OneToOne(() => User, user => user.admin, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @OneToOne(() => ModeratorEntity, moderator => moderator.admin)
  moderator: ModeratorEntity;
  
}


