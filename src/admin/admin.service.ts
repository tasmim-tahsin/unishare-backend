import { Injectable } from '@nestjs/common';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO } from './admin.dto';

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
    getAdminById(id: number): object {
    return {message: `Admin details for ID: ${id}`, adminDetails: {id: id, name: 'tahsin', username: 'tahsinniyan123'}};
  }
}
