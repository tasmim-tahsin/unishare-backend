import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contributor } from './contributor.entity';
import { ContributorProfile } from './contributor-profile.entity';
import { Material } from '../material/material.entity';
import { CreateContributorDto, LoginDto, UpdateContributorDto, UpdateProfileDto, AddMaterialDto } from './contributor.dto';
import bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { profile } from 'console';


@Injectable()
export class ContributorService {
  constructor(
    @InjectRepository(Contributor)
    private contributorRepo: Repository<Contributor>,
    @InjectRepository(ContributorProfile)
    private profileRepo: Repository<ContributorProfile>,
    @InjectRepository(Material)
    private materialRepo: Repository<Material>,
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
    console.log(contributor.id);

    return {
      id: contributor.id,
      accesstoken: token     
    };
  }

  //================== route 3 - get by id ===========================
  async getContributorById(id: number) {
    const contributor = await this.contributorRepo.findOne({
      where: { id },
      relations: ['profile']
    });
    if (!contributor) throw new HttpException('Contributor not found', HttpStatus.NOT_FOUND);

    //const { password,joiningDate, ...result } = contributor;
    return {
      id: contributor.id,
      name: contributor.name,
      profile: {
        department: contributor.profile?.department || 'Not set',
        semester: contributor.profile?.semester || 'Not set',
      },
    };
  }

  //======================route 4 - update name or email ==================
  async updateContributor(id: number, dto: UpdateContributorDto) {
    const contributor = await this.contributorRepo.findOne({ where: { id } });

    if (!contributor) { throw new HttpException('Contributor not found!', HttpStatus.NOT_FOUND);}
    if (dto.name) contributor.name = dto.name;

    if (dto.email && dto.email !== contributor.email) {
      const emailExists = await this.contributorRepo.findOne({
        where: { email: dto.email },
      });

      if (emailExists) {
        throw new HttpException('Email already in use!', HttpStatus.BAD_REQUEST);
      }

      contributor.email = dto.email;
    }

    const updated = await this.contributorRepo.save(contributor);

    console.log(contributor.name, contributor.email);

    return {
      name: contributor.name,
      email: contributor.email,
    }
  }

  //=================route 5 - delte contributor along with all other tables =================
  async deleteContributor(id: number, password: string) {
    const contributor = await this.contributorRepo.findOne({ where: { id } });
    if (!contributor) throw new HttpException('Contributor not found', HttpStatus.NOT_FOUND);

    if (!password) throw new HttpException('Password is required', HttpStatus.BAD_REQUEST);

    const isMatch = await bcrypt.compare(password, contributor.password);
    if (!isMatch) throw new HttpException('Invalid password', HttpStatus.UNAUTHORIZED);

    await this.contributorRepo.remove(contributor);

    return { message: 'Contributor deleted successfully' };
  }

  //==================route 6 - update profile - one to one rltm=====================
  async updateProfile(id: number, dto: UpdateProfileDto, file?: Express.Multer.File) {
    const profile = await this.profileRepo.findOne({ where: { contributor: { id } } });
    if (!profile) throw new HttpException('Profile not found', HttpStatus.NOT_FOUND);

    if (dto.department) profile.department = dto.department;
    if (dto.semester) profile.semester = dto.semester;
    if (dto.phoneNumber) profile.phoneNumber = dto.phoneNumber;

    if (file) {profile.profilePicture = file.filename; }

    const updated = await this.profileRepo.save(profile);

    return {
      department: profile.department,
      semester: profile.semester,
      phoneNumber: profile.phoneNumber
    };
  }

  //=======================route 7 - cont add material - one to many =============
  async addMaterial(contributorId: number, dto: AddMaterialDto) {
    const contributor = await this.contributorRepo.findOne({ where: { id: contributorId }, relations: ['profile'], });
    if (!contributor) throw new HttpException('Contributor not found', HttpStatus.NOT_FOUND);

    const material = this.materialRepo.create({
      ...dto,
      contributor,
    });

    const savedMaterial = await this.materialRepo.save(material);
    return {
      contributorName: contributor.name,
      contributorDept: contributor.profile?.department || 'Not Set',
      materialId: material.id,
      title: material.title,
      description: material.description
    };
  }

  //=========================route 8 - cont deletes material - one to many ============
  async removeMaterial(contributorId: number, materialId: number) {
    const material = await this.materialRepo.findOne({
      where: { id: materialId },
      relations: ['contributor'], // load contributor info
    });

    if (!material) {throw new HttpException('Material not found', HttpStatus.NOT_FOUND);}

    if (material.contributor.id !== contributorId) {
      throw new HttpException('You are not allowed to delete this material', HttpStatus.FORBIDDEN);
    }
    
    await this.materialRepo.remove(material);

    return { message: 'Material deleted successfully' };
}

}
