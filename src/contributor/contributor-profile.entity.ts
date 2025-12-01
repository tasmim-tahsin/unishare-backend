import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Contributor } from './contributor.entity';

@Entity()
export class ContributorProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  department: string;

  @Column({ length: 50, nullable: true })
  semester: string;

  @Column({ length: 15, nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  profilePicture: string;

  /**
   * One-to-One → Contributor
   * This side owns the relationship
   * @JoinColumn creates contributor_id FK
   */
  @OneToOne(() => Contributor, (contributor) => contributor.profile)
  @JoinColumn()
  contributor: Contributor;
}
