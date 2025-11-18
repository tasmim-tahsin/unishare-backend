import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, Res, UploadedFile, UseInterceptors, UsePipes, ValidationPipe } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO, UpdateAdminDTO, UpdatePasswordDTO, UpdatePhoneDTO } from './admin.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, MulterError } from 'multer';
import { AdminEntity } from './admin.entity';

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

  // @Post("createadmin")

  //   // @UseInterceptors(FileInterceptor('file',
  //   // { fileFilter: (req, file, cb) => {
  //   //   if (file.originalname.match(/^.*\.(jpg|webp|png|jpeg)$/))
  //   //     cb(null, true);
  //   //   else {
  //   //     cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'image'), false);
  //   //   }
  //   // },
  //   //   limits: { fileSize: 1024*1024*2 },
  //   //   storage:diskStorage({
  //   //   destination: './uploads',
  //   // filename: function (req, file, cb) {
  //   // cb(null,Date.now()+file.originalname)
  //   // },
  //   // })
  //   // }))
  //   // uploadFile(@UploadedFile() file: Express.Multer.File) {
  //   //   return {message: 'File uploaded successfully', filename: file.filename};
    
  // }
  @Post("createadmin")
    createAdmin(@Body() myobj:CreateAdminDTO): object {
    return this.adminService.createAdmin(myobj);
    }

    @Get('/getimage/:name')
    getImages(@Param('name') name, @Res() res) {
    res.sendFile(name,{ root: './uploads' })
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

  @Get('getalladmins')
  getAllAdmins(): object {
    return this.adminService.getAllAdmins();
  }
  @Delete('removeuser/:id')
    removeUser(@Param('id') id: number): object {
    return this.adminService.removeUser(id);
  }
  @Put("updateadmin/:id")
    updateAdmin(@Param('id') id:number, @Body()updateAdminDTO: UpdateAdminDTO):object{
      return this.adminService.UpdateAdminid(id, updateAdminDTO);
    }

    @Patch("updatepassword/:id")
    updatePassword(@Param('id') id:number, @Body()updatePasswordDTO: UpdatePasswordDTO):object{
      return this.adminService.UpdatePassword(id, updatePasswordDTO);
    }


    @Patch("update-phone/:id")
  updatePhone(@Param("id") id: string, @Body() data: UpdatePhoneDTO) {
    return this.adminService.updatePhone(id, data);
  }

  @Get("null-fullname")
  getUsersWithNullFullName() {
    return this.adminService.usersWithNullFullName();
  }

  @Delete("delete/:id")
  deleteUser(@Param("id") id: string) {
    return this.adminService.deleteUser(id);
  }
    
}
