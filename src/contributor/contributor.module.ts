import { Module } from '@nestjs/common';
import { ContributorController } from './contributor.controller';
import { ContributorService } from './contributor.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Contributor } from './contributor.entity';
import { ContributorProfile } from './contributor-profile.entity';
import { Material } from '../material/material.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Contributor, ContributorProfile, Material]),
  ],
  controllers: [ContributorController],
  providers: [ContributorService],
})
export class ContributorModule {}
