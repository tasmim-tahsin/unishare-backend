import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contributor } from './contributor.entity';
import { ContributorProfile } from './contributor-profile.entity';
import { CreateContributorDto } from './contributor.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class ContributorService {
  constructor(
    @InjectRepository(Contributor)
    private contributorRepo: Repository<Contributor>,
    @InjectRepository(ContributorProfile)
    private profileRepo: Repository<ContributorProfile>,
  ) {}

  ///=========================+ROute 1 - Create===================
  async create(dto: CreateContributorDto) {

    const existing = await this.contributorRepo.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new HttpException('Email already in use', HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);   ///password hashing
    console.log(hashedPassword);

    const contributor = this.contributorRepo.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      joiningDate: new Date(),
    });

    const savedContributor = await this.contributorRepo.save(contributor);

    const profile = this.profileRepo.create({
      ...dto.profile,
      contributor: savedContributor,
    });

    const savedProfile = await this.profileRepo.save(profile);
    savedContributor.profile = savedProfile;

    const result = {
      id: savedContributor.id,
      name: savedContributor.name,
      email: savedContributor.email,
      joiningDate: savedContributor.joiningDate,
    };
    return result;
  }
}
