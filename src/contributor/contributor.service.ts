import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contributor } from './contributor.entity';
import { ContributorProfile } from './contributor-profile.entity';
import { CreateContributorDto, LoginDto } from './contributor.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';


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

  //=======================route 2 - login + JWT Token =====================
  async login(dto: LoginDto) {
    const contributor = await this.contributorRepo.findOne({ where: { email: dto.email } });
    if (!contributor) throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);

    const valid = await bcrypt.compare(dto.password, contributor.password);
    if (!valid) throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);

    //jwt token here
    const token = jwt.sign(
      { id: contributor.id, email: contributor.email },
      'testKey', 
      { expiresIn: '1h' },
    );
    console.log(token);
    return { accesstoken: token };
    
  }

  //================== route 3 - get by id ===========================
  async getContributorById(id: number) {
    const contributor = await this.contributorRepo.findOne({
      where: { id },
      relations: ['profile']
    });
    if (!contributor) throw new HttpException('Contributor not found', HttpStatus.NOT_FOUND);

    const { password, ...result } = contributor;
    return result;
  }


}
