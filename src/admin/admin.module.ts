import { Module } from "@nestjs/common";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AdminEntity } from "./admin.entity";
import { ModeratorEntity } from "src/moderator/moderator.entity";
import { User } from "src/user/user.entity";

@Module({
    imports: [TypeOrmModule.forFeature([AdminEntity, ModeratorEntity, User])],
    controllers: [AdminController],
    providers: [AdminService],
     exports: [AdminService]
})
export class AdminModule {}