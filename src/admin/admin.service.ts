import { Injectable } from '@nestjs/common';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO, UpdateAdminDTO, UpdatePasswordDTO } from './admin.dto';

@Injectable()
export class AdminService {
    getHello(): string {
    return 'Hello from Admin Service!';
  }
  createModerator(myobj:CreateModeratorDTO): object {
    return {message: 'Moderator Created!', moderatorDetails: myobj};
  }
    createStudent(myobj:CreateStudentDTO): object {
    return {message: 'Student Created!', studentDetails: myobj};
    }
    createAdmin(myobj:CreateAdminDTO): object {
    return {message: 'Admin Created!', adminDetails: myobj};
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

}
