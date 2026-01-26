import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { User } from "./user.entity";
import { CreateUserDto, LoginDto, UpdateUserDto } from "./user.dto";
import * as bcrypt from 'bcrypt';
import { PrimaryGeneratedColumn } from 'typeorm';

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

    @Patch('update/:email')
    async updateUserByEmail(@Param('email') email: string, @Body() updatedInfo:UpdateUserDto):Promise<UpdateUserDto>{
      return this.userService.updateUserByEmail(email,updatedInfo);
    }
    @Delete('delete/:email')
    async deleteUserByEmail(@Param('email') email: string){
      return this.userService.deleteUserByEmail(email);
    }
    @Delete('deletebyid/:id')
    async deleteUserById(@Param('id') id: string){
      return this.userService.deleteUserById(id);
    }
}