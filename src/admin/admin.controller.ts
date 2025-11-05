import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO } from './admin.dto';

@Controller("admin") //admin/createadmin
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post("createmoderator")
  createModerator(@Body() myobj:CreateModeratorDTO): object {
    return this.adminService.createModerator(myobj);
  }

  @Post("createstudent")
  createStudent(@Body() myobj:CreateStudentDTO): object {
    return this.adminService.createStudent(myobj);
  }

  @Post("createadmin")
    createAdmin(@Body() myobj:CreateAdminDTO): object {
    return this.adminService.createAdmin(myobj);
    }

    @Post("createcollaborator")
    createCollaborator(@Body() myobj:CreateCollaboratorDTO): object {
    return this.adminService.createCollaborator(myobj);
    }
    @Get('getbyid/:id')
    getById(@Param('id') id: number): object {
    return this.adminService.getById(id);
  }

  @Get('getbynameandid')
  getByNameAndId(@Query('name') name: string, @Query('id') id: number): object {
    return this.adminService.getByNameAndId(name, id);
  }
  @Delete('removeuser/:id')
    removeUser(@Param('id') id: number): object {
    return this.adminService.removeUser(id);
  }
}
