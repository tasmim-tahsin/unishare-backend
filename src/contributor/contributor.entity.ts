import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { ContributorProfile } from './contributor-profile.entity';
import { Material } from '../material/material.entity';

@Entity()
export class Contributor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @CreateDateColumn()
  joiningDate: Date;


  @OneToOne(() => ContributorProfile, (profile) => profile.contributor)
  profile: ContributorProfile;

  @OneToMany(() => Material, (material) => material.contributor)
  materials: Material[];
}
