import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Contributor } from '../contributor/contributor.entity';

@Entity()
export class Material {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  fileUrl: string;

  /**
   * Many-to-One → Contributor
   * Contributor can have many materials
   */
  @ManyToOne(() => Contributor, (contributor) => contributor.materials, {
    onDelete: 'CASCADE',
  })
  contributor: Contributor;
}
