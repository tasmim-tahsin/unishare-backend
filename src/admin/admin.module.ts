import { Module } from "@nestjs/common";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AdminEntity } from "./admin.entity";
import { ModeratorEntity } from "src/moderator/moderator.entity";
import { User } from "src/user/user.entity";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MailerModule } from "@nestjs-modules/mailer";

@Module({
    imports: [
        ConfigModule, // ensures ConfigService is available
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        transport: {
          host: config.get('SMTP_HOST'),
          port: Number(config.get('SMTP_PORT')),
          secure: config.get('SMTP_SECURE') === 'true' || config.get('SMTP_SECURE') === true,
          auth: {
            user: config.get('SMTP_USER'),
            pass: config.get('SMTP_PASS'),
          },
        },
        defaults: {
          from: config.get('MAIL_FROM'),
        },
        // optional: preview: true for development,
      }),
    }),
        TypeOrmModule.forFeature([AdminEntity, ModeratorEntity, User])
    ],
    controllers: [AdminController],
    providers: [AdminService],
     exports: [AdminService]
})
export class AdminModule {}