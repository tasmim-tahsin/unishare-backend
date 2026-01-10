import { Injectable, NotFoundException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO, loginDTO, UpdateAdminDTO, UpdatePasswordDTO, UpdatePhoneDTO } from './admin.dto';
import { CreateUserDto } from 'src/user/user.dto';
import { AdminEntity } from './admin.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { ModeratorEntity } from 'src/moderator/moderator.entity';
import { User } from 'src/user/user.entity';
import e from 'express';
import { JwtService } from '@nestjs/jwt';
import { MailerService } from '@nestjs-modules/mailer';
import { Exception } from 'handlebars';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AdminService {
  // addAdmin(myobj: CreateAdminDTO): CreateAdminDTO | PromiseLike<CreateAdminDTO> {
  //   throw new Error('Method not implemented.');
  // }
  // findOne(logindata: loginDTO) {
  //   throw new Error('Method not implemented.');
  // }
  constructor(@InjectRepository(AdminEntity) private adminRepository:Repository<AdminEntity>,
@InjectRepository(ModeratorEntity) private moderatorRepo:Repository<ModeratorEntity>,
@InjectRepository(User) private userRepo:Repository<User>,
private jwtService: JwtService, private readonly mailerService: MailerService ) {}



    getHello(): string {
    return 'Hello from Admin Service!';
  }
//   createModerator(myobj:CreateModeratorDTO): object {
//     return {message: 'Moderator Created!', moderatorDetails: myobj};
//   }
//     createStudent(myobj:CreateStudentDTO): object {
//     return {message: 'Student Created!', studentDetails: myobj};
//     }
//     createAdmin(myobj: CreateAdminDTO): object {
//     const admin = this.adminRepository.create(myobj);
//     return this.adminRepository.save(admin);
// }

//     getAllAdmins():Promise<AdminEntity[]> {
//       return this.adminRepository.find();
//     }
//     createCollaborator(myobj:CreateCollaboratorDTO): object {
//     return {message: 'Collaborator Created!', collaboratorDetails: myobj};
//  }
//     getById(id: number): object {
//     return {message: `Admin details for ID: ${id}`, adminDetails: {id: id, name: 'tahsin', username: 'tahsinniyan123'}};
//   }
//     getByNameAndId(name: string, id: number): object {
//     return {message: `${name} and ID: ${id}`};
//     }
//     removeUser(id: number): object {
//     return {message: `User with ID: ${id} has been removed.`};
//     }
//     UpdateAdminid(id:number, updateAdminDTO:UpdateAdminDTO): object{
//       return {message: `Admin with ID: ${id} has been updated.`, updateAdminDTO}
//     }

//     UpdatePassword(id:number, updatePasswordDTO:UpdatePasswordDTO): object{
//       return {message: `ID: ${id}'s password has been updated.`, updatePasswordDTO}
//     }



//   async updatePhone(email: string, updatePhoneDTO: UpdatePhoneDTO) {
//     const user = await this.adminRepository.findOne({ where: { email } });
//      if (!user) {
//       throw new NotFoundException(`User with email: ${email} not found.`);
//     }  
//     user.phone = updatePhoneDTO.phone;
//     return await this.adminRepository.save(user);
//   }

//   async usersWithNullFullName() {
//     return await this.adminRepository.find({
//       where: { fullName: IsNull() },
//       select:{
//         id: true,
//         fullName: true
//       }
//     });
//   }

//   async deleteUser(id: string) {
//     const result = await this.adminRepository.delete(id);
//     if (result.affected === 0) {
//      throw new NotFoundException(`User with ID: ${id} not found.`);
//     }
//     return { message: `User ${id} has been removed` };
//   }

//   async updateStatus(id: string, isActive: boolean) {
//     const user = await this.adminRepository.findOne({ where: { id } });
//     if (!user) {
//       throw new NotFoundException(`User with ID: ${id} not found.`);
//       // return { message: `User with ID: ${id} not found.` };
//     }
//     user.isActive = isActive;
//     return await this.adminRepository.save(user);
//   }
//   async createmoderatorwithadmin(adminid:number,moderatordata:ModeratorEntity): Promise<ModeratorEntity>{
//     const admin=await this.adminRepository.findOneBy({id:adminid.toString()});
//     if(admin != null){
//       moderatordata.admin=admin;
//       return this.moderatorRepo.save(moderatordata);

      
//     }
//     else{
//       throw new Error("Admin not found");
//     }
//   }

//   getAllModeratorsWithAdmin(id:string): Promise<AdminEntity[]> {
//     return this.adminRepository.find({ relations: ['moderators'] });
//   }
//   getAllModerators(id:string): Promise<ModeratorEntity[]> {
//     return this.moderatorRepo.find({
//       where: {
//         admin: { id: id }
//       },
//       relations: ['admin']
//     });
//   }

//   async createUser(userData: User): Promise<User>{
//     const user = this.adminRepository.create(userData);
//     if(!user){
//       throw new UnauthorizedException('User creation failed');
//     }
//     return this.userRepo.save(user);
//   }
//   async deleteModerator(id: string){
//     const res=await this.moderatorRepo.delete(id);
//     if(res.affected===0){
//       throw new NotFoundException(`Moderator with ID: ${id} not found.`);
//     }
//     else{
//     return { message: `Moderator with ID: ${id} has been removed.` };
//     }
//   }
//   async updateModerator(id: string, moderatorData: ModeratorEntity): Promise<ModeratorEntity> {
//     const moderator = await this.moderatorRepo.findOneBy({ id: Number(id) });
//     if (!moderator) {
//       throw new Error(`Moderator with ID: ${id} not found.`);
//     }
//     else {
//       Object.assign(moderator, moderatorData);
//       return this.moderatorRepo.save(moderator);
//     }
//   }

//   async addAdmin(myobj: CreateAdminDTO): Promise<AdminEntity> {
//         const admin = this.adminRepository.create(myobj);
//         return await this.adminRepository.save(admin);
//     }


  async findOne( logindata:loginDTO): Promise<any> {
        return await this.adminRepository.findOneBy({email:logindata.email});
      }

  async addUser(userData: CreateUserDto): Promise<User> {
    try {
      // Check if user with this email already exists
      const existingUser = await this.userRepo.findOneBy({ email: userData.email });
      if (existingUser) {
        throw new BadRequestException('User with this email already exists');
      }

      // Hash the password
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      
      // Create the user
      const user = this.userRepo.create({
        ...userData,
        password: hashedPassword,
      });

      await this.userRepo.save(user);

      // Send welcome email
      await this.sendWelcomeEmail(userData.email, userData.fullName);

      // Return user without password
      const { password, ...safeUser } = user;
      return safeUser as User;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Error creating user: ' + error.message);
    }
  }

  async getAllUsers(): Promise<User[]> {
    const users = await this.userRepo.find();
    // Remove passwords from all users
    return users.map(({ password, ...safeUser }) => safeUser as User);
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User with ID: ${id} not found`);
    }
    const { password, ...safeUser } = user;
    return safeUser as User;
  }

  async updateUser(id: string, userData: Partial<CreateUserDto>): Promise<User> {
    try {
      const user = await this.userRepo.findOneBy({ id });
      if (!user) {
        throw new NotFoundException(`User with ID: ${id} not found`);
      }

      // If email is being updated, check if it's already in use
      if (userData.email && userData.email !== user.email) {
        const existingUser = await this.userRepo.findOneBy({ email: userData.email });
        if (existingUser) {
          throw new BadRequestException('Email already in use');
        }
      }

      // If password is being updated, hash it
      if (userData.password) {
        const salt = await bcrypt.genSalt();
        userData.password = await bcrypt.hash(userData.password, salt);
      }

      // Update the user
      Object.assign(user, userData);
      await this.userRepo.save(user);

      // Return user without password
      const { password, ...safeUser } = user;
      return safeUser as User;
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Error updating user: ' + error.message);
    }
  }

  async removeUser(id: string): Promise<any> {
    try {
      const user = await this.userRepo.findOneBy({ id });
      if (!user) {
        throw new NotFoundException(`User with ID: ${id} not found`);
      }

      await this.userRepo.delete(id);
      return { message: `User with ID: ${id} has been removed successfully` };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Error removing user: ' + error.message);
    }
  }



    async sendWelcomeEmail(to: string, username: string) {
    await this.mailerService.sendMail({
      to, // receiver email
      subject: 'Welcome to Our App!',
      text: `Hello ${username}, welcome to our app.`,
      html: `<body style="font-family: Arial, sans-serif; background: #f6f7fb; padding: 30px;">
    <div style="max-width: 550px; margin: auto; background: #ffffff; padding: 30px; border-radius: 12px; box-shadow: 0 4px 14px rgba(0,0,0,0.08);">

      <h2 style="text-align: center; color: #4c6ef5; margin-bottom: 10px;">🎉 Welcome to UniShare!</h2>

      <p style="font-size: 16px; color: #333;">
        Hi ${username},
      </p>

      <p style="font-size: 15px; color: #444;">
        We're excited to have you onboard! Your account has been successfully created, and you're all set to explore everything we offer.
      </p>

      <p style="font-size: 15px; color: #444;">
        Here's a quick overview:
      </p>

      <ul style="padding-left: 20px; color: #444; font-size: 15px; line-height: 1.6;">
        <li>Access personalized features</li>
        <li>Stay updated with notifications</li>
        <li>Quick and secure login</li>
      </ul>

      <div style="text-align: center; margin-top: 30px;">
        <a href="" 
           style="background: #4c6ef5; padding: 12px 25px; color: white; text-decoration: none; border-radius: 8px; font-size: 16px;">
          Login to Your Account
        </a>
      </div>

      <p style="margin-top: 25px; color: #555; font-size: 14px;">
        If you didn’t create this account, please ignore this email or contact our support team.
      </p>

      <p style="margin-top: 20px; font-size: 12px; color: #888; text-align: center;">
        — The UniShare Team
      </p>

    </div>
  </body>`,   // you can send HTML too
      // or use template: { template: './welcome', context: { username } }
    });
  }

  // getModeratorByAdminId(id:string): Promise<ModeratorEntity[]> {
  //   return this.moderatorRepo.find({
  //     where: {
  //       admin: { id: id }
  //     },
  //     relations: ['admin']
  //   });
  // }

  
}
