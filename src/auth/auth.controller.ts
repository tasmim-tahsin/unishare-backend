import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe,
  Res,
  Get,
  Req,
  UseGuards,
  HttpException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginDto } from 'src/user/user.dto';
import * as bcrypt from 'bcrypt';
import { User } from 'src/user/user.entity';
import type { Response } from 'express';
import { AuthGuard } from './auth.guard';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { AdminService } from './../admin/admin.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private jwtService: JwtService,
    private adminService: AdminService

  ) {}

  @Post('register')
  @UsePipes(new ValidationPipe())
  async addUser(@Body() myobj: CreateUserDto): Promise<User> {
    const salt = await bcrypt.genSalt();
    myobj.password = await bcrypt.hash(myobj.password, salt);
    await this.adminService.sendWelcomeEmail(myobj.email, myobj.fullName ?? 'User');
    return this.authService.signUp(myobj);
  }

  @Post('login')
  async signIn(
    @Body() logindata: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = await this.authService.signIn(logindata);

    res.cookie('access_token', token, {
      httpOnly: true,
      secure: false, // true in production (HTTPS)
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // jwtConstants.secret=token;

    return {
      message: 'Login successful',
    };
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token');
    return { message: 'Logged out successfully' };
  }

  @Get('me')
  @UseGuards(AuthGuard)
    me(@Req() req: any) {
      // user was injected by AuthGuard
    return req.user;
}
  
}
