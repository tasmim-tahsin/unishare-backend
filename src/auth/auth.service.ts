import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminService } from '../admin/admin.service';
import { CreateAdminDTO, loginDTO } from 'src/admin/admin.dto';
import * as bcrypt from 'bcrypt';
import { AdminEntity } from '../admin/admin.entity';
import { CreateUserDto, LoginDto } from 'src/user/user.dto';
import { User } from 'src/user/user.entity';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private adminService: AdminService,
    private userService: UserService, 
    private jwtService: JwtService
  ) {}

  
  async signUp(myobj: CreateUserDto): Promise<User> {
    return await this.userService.createUser(myobj);
}


  async signIn( logindata:LoginDto): Promise<{ access_token: string }> {
    const user = await this.userService.findOne( logindata);
    const payload = { email: user.user.email};
    // console.log(user.user.email);
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}