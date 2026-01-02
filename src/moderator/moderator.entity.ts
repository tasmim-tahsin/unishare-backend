import { AdminEntity } from "src/admin/admin.entity";
import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ModeratorEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column()
    phone: string;


    @ManyToOne(() => AdminEntity, admin => admin.moderators)
    admin: AdminEntity;

    @OneToOne(() => AdminEntity, admin => admin.moderator)
    adminModerator: AdminEntity;
}