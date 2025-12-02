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

  /**
   * One-to-One → ContributorProfile
   * (Profile holds the foreign key)
   */
  @OneToOne(() => ContributorProfile, (profile) => profile.contributor)
  profile: ContributorProfile;

  /**
   * One-to-Many → Materials
   */
  @OneToMany(() => Material, (material) => material.contributor)
  materials: Material[];
}
