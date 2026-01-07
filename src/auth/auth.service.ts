import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { CreateUserDto, LoginDto } from 'src/user/user.dto';
import { User } from 'src/user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async signUp(myobj: CreateUserDto): Promise<User> {
    return this.userService.createUser(myobj);
  }

  async signIn(logindata: LoginDto): Promise<string> {
    const result = await this.userService.findOne(logindata);

    if (!result?.user) {
      throw new UnauthorizedException();
    }

    const payload = {
      id: result.user.id,
      email: result.user.email,
      name: result.user.fullName,
      role: result.user.userType,
    };

    return this.jwtService.sign(payload);
  }

}
