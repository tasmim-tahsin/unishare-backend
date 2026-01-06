// // auth.service.ts
// import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
// import { Repository } from 'typeorm';
// import { ResigterUserEntity } from 'src/moderator/moderator.entity';
// import { InjectRepository } from '@nestjs/typeorm';
// import { RegisterDto, LoginDto } from './auth.dto';
// import * as bcrypt from 'bcrypt';
// import { JwtService } from '@nestjs/jwt';

// @Injectable()
// export class AuthService {
//   constructor(
//     @InjectRepository(ResigterUserEntity) private userRepo: Repository<ResigterUserEntity>,
//     private jwtService: JwtService,
//   ) {}

//   async register(dto: RegisterDto) {
//     const existing = await this.userRepo.findOne({ where: { email: dto.email } });
//     if (existing) throw new ConflictException('Email already in use');

//     const salt = await bcrypt.genSalt();
//     const hashedPassword = await bcrypt.hash(dto.password, salt);

//     const user = this.userRepo.create({ ...dto, password: hashedPassword });
//     await this.userRepo.save(user);

//     return { message: 'User registered successfully' };
//   }

//   async login(dto: LoginDto) {
//     const user = await this.userRepo.findOne({ where: { email: dto.email } });
//     if (!user) throw new UnauthorizedException('Invalid credentials');
  
//     const passwordValid = await bcrypt.compare(dto.password, user.password);
//     if (!passwordValid) throw new UnauthorizedException('Invalid credentials');
  
//     const payload = { sub: user.id, email: user.email };
//     const token = this.jwtService.sign(payload);
  
//     return { access_token: token };
//   }
  
// }
