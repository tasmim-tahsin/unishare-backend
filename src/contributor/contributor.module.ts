import { Module } from '@nestjs/common';
import { ContributorController } from './contributor.controller';
import { ContributorService } from './contributor.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Contributor } from './contributor.entity';
import { ContributorProfile } from './contributor-profile.entity';
import { Material } from '../material/material.entity';

import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [
    TypeOrmModule.forFeature([Contributor, ContributorProfile, Material]),
    MailerModule.forRoot({
      transport: {
        host: 'sandbox.smtp.mailtrap.io',
        port: 2525,
        auth: {
          user: '2b8bbacbe4e66eff8b5dcc30ea697a91',
          pass: '19ae22eb7f0',
        },
      },
      defaults: {
        from: '"UniShare" <no-reply@unishare.com>',
      },
    }),
  ],
  controllers: [ContributorController],
  providers: [ContributorService],
})
export class ContributorModule {}
