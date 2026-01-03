import { Body, Controller, Post,UsePipes, UseInterceptors, UploadedFile, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAdminDTO, loginDTO } from 'src/admin/admin.dto';
import * as bcrypt from 'bcrypt';
import { AdminEntity } from '../admin/admin.entity';
import { CreateUserDto, LoginDto } from 'src/user/user.dto';
import { User } from 'src/user/user.entity';
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
    @UsePipes(new ValidationPipe)
    async addUser(@Body() myobj: CreateUserDto): Promise<User> {
      const salt = await bcrypt.genSalt();
      const hashedpassword = await bcrypt.hash(myobj.password, salt); 
      myobj.password= hashedpassword;
        return this.authService.signUp(myobj);
    }
  @Post('login')
  signIn(@Body() logindata: LoginDto): Promise<{ access_token: string }> {
    return this.authService.signIn(logindata);
  }

 
}