import { HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { CreateUserDto, UpdateUserDto } from "./user.dto";
import { Repository } from "typeorm";
import { loginDTO } from "src/admin/admin.dto";
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  // User service methods would go here
  constructor(@InjectRepository(User) private userRepository: Repository<User>) {}

  async createUser(myobj:CreateUserDto): Promise<User> {
    const user = this.userRepository.create(myobj);
    try{
    await this.userRepository.save(user);
    } catch (error) {
      throw new HttpException('Error creating user', 500);
    }
    // Remove password before returning
    const { password, ...safeUser } = user;
    return safeUser as User;
  }


  async getAllUsers(): Promise<User[]> {
    return this.userRepository.find();
  }


  async findOne(logindata: loginDTO): Promise<any> {
    const user = await this.userRepository.findOneBy({
      email: logindata.email,
    });

    if (!user) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    const passwordMatch = await bcrypt.compare(
      logindata.password,
      user.password,
    );

    if (!passwordMatch) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    // NEVER return password
    const { password, ...safeUser } = user;
    return {
      message: 'Login successful',
      user: safeUser,
    };
  }

  async getUserByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    // Remove password before returning
    const { password, ...safeUser } = user;
    return safeUser as User;
  }

  async updateUserByEmail(email:string, userInfo:UpdateUserDto):Promise<User>{
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      console.log(user)
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      
    }
    
    try {
      user.fullName = userInfo.fullName;
      user.email = userInfo.email;
      user.userType = userInfo.userType;
      
      // Save the updated user
      await this.userRepository.save(user);
      
      // Remove password before returning
      const { password, ...safeUser } = user;
      return safeUser as User;
    } catch (error) {
      throw new HttpException('Error updating user', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteUserByEmail(email:string): Promise<{ message: string }> {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    
    try {
      await this.userRepository.delete({ email });
      return { message: `User with email ${email} has been deleted successfully` };
    } catch (error) {
      throw new HttpException('Error deleting user', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteUserById(id:string): Promise<{ message: string }> {
     const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    
    try {
      await this.userRepository.delete({ id });
      return { message: `User with id ${id} has been deleted successfully` };
    } catch (error) {
      throw new HttpException('Error deleting user', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}