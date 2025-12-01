import { Injectable } from '@nestjs/common';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO, UpdateAdminDTO, UpdatePasswordDTO, UpdatePhoneDTO } from './admin.dto';
import { AdminEntity } from './admin.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { ModeratorEntity } from 'src/moderator/moderator.entity';

@Injectable()
export class AdminService {
  constructor(@InjectRepository(AdminEntity) private adminRepository:Repository<AdminEntity>,
@InjectRepository(ModeratorEntity) private moderatorRepo:Repository<ModeratorEntity> ) {}
    getHello(): string {
    return 'Hello from Admin Service!';
  }
  createModerator(myobj:CreateModeratorDTO): object {
    return {message: 'Moderator Created!', moderatorDetails: myobj};
  }
    createStudent(myobj:CreateStudentDTO): object {
    return {message: 'Student Created!', studentDetails: myobj};
    }
    createAdmin(myobj: CreateAdminDTO): object {
    const admin = this.adminRepository.create(myobj);
    return this.adminRepository.save(admin);
}

    getAllAdmins():Promise<AdminEntity[]> {
      return this.adminRepository.find();
    }
    createCollaborator(myobj:CreateCollaboratorDTO): object {
    return {message: 'Collaborator Created!', collaboratorDetails: myobj};
 }
    getById(id: number): object {
    return {message: `Admin details for ID: ${id}`, adminDetails: {id: id, name: 'tahsin', username: 'tahsinniyan123'}};
  }
    getByNameAndId(name: string, id: number): object {
    return {message: `${name} and ID: ${id}`};
    }
    removeUser(id: number): object {
    return {message: `User with ID: ${id} has been removed.`};
    }
    UpdateAdminid(id:number, updateAdminDTO:UpdateAdminDTO): object{
      return {message: `Admin with ID: ${id} has been updated.`, updateAdminDTO}
    }

    UpdatePassword(id:number, updatePasswordDTO:UpdatePasswordDTO): object{
      return {message: `ID: ${id}'s password has been updated.`, updatePasswordDTO}
    }



  async updatePhone(email: string, updatePhoneDTO: UpdatePhoneDTO) {
    const user = await this.adminRepository.findOne({ where: { email } });
     if (!user) {
      return { message: `User with : ${email} not found.` };
    }  
    user.phone = updatePhoneDTO.phone;
    return await this.adminRepository.save(user);
  }

  async usersWithNullFullName() {
    return await this.adminRepository.find({
      where: { fullName: IsNull() },
      select:{
        id: true,
        fullName: true
      }
    });
  }

  async deleteUser(id: string) {
    const result = await this.adminRepository.delete(id);
    if (result.affected === 0) {
      return { message: `User with ID: ${id} not found.` };
    }
    return { message: `User ${id} has been removed` };
  }

  async updateStatus(id: string, isActive: boolean) {
    const user = await this.adminRepository.findOne({ where: { id } });
    if (!user) {
      return { message: `User with ID: ${id} not found.` };
    }
    user.isActive = isActive;
    return await this.adminRepository.save(user);
  }
  async createmoderatorwithadmin(adminid:number,moderatordata:ModeratorEntity): Promise<ModeratorEntity>{
    const admin=await this.adminRepository.findOneBy({id:adminid.toString()});
    if(admin != null){
      moderatordata.admin=admin;
      return this.moderatorRepo.save(moderatordata);

      
    }
    else{
      throw new Error("Admin not found");
    }
  }

  getAllModeratorsWithAdmin(): Promise<AdminEntity[]> {
    return this.adminRepository.find({ relations: ['moderators'] });
  }
  
} 
