import { Entity, Column, PrimaryColumn, BeforeInsert } from 'typeorm';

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
}


