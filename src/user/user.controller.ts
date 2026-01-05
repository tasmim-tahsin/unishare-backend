import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { User } from "./user.entity";
import { CreateUserDto, LoginDto } from "./user.dto";
import * as bcrypt from 'bcrypt';

@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}
    @Post("createuser")
    async createUser(@Body() myobj:CreateUserDto): Promise<User> {
      const salt = await bcrypt.genSalt();
      const hashedpassword = await bcrypt.hash(myobj.password, salt); 
      myobj.password= hashedpassword;
      return this.userService.createUser(myobj);
    }

    @Get("getallusers")
    async getAllUsers(): Promise<User[]> {
    return this.userService.getAllUsers();
    }
    
    @Post('login')
    async login(@Body() logindata:LoginDto): Promise<any> {
        return this.userService.findOne( logindata);
    }

    @Get('getuser/:email')
    async getUserByEmail(@Param('email') email: string): Promise<User> {
        return this.userService.getUserByEmail(email);
    }
}