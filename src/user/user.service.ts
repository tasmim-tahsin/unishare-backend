import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { CreateUserDto } from "./user.dto";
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
}