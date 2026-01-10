import { AdminEntity } from "src/admin/admin.entity";
import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Resource } from "src/resource/resource.entity";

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


    // @ManyToOne(() => AdminEntity, admin => admin.moderators)
    // admin: AdminEntity;

    // @OneToOne(() => AdminEntity, admin => admin.moderator)
    // adminModerator: AdminEntity;

    // @OneToMany(() => Resource, (resource) => resource.moderator, {
    //     cascade: true,
    // })
    // resources: Resource[];
}