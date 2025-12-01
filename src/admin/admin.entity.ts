import { ModeratorEntity } from 'src/moderator/moderator.entity';
import { Entity, Column, PrimaryColumn, BeforeInsert, OneToMany } from 'typeorm';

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
}


