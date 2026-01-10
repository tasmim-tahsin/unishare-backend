import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, Res, UploadedFile, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDTO, CreateCollaboratorDTO, CreateModeratorDTO, CreateStudentDTO, loginDTO, UpdateAdminDTO, UpdatePasswordDTO, UpdatePhoneDTO } from './admin.dto';
import { CreateUserDto } from 'src/user/user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, MulterError } from 'multer';
import { AdminEntity } from './admin.entity';
import { ModeratorEntity } from 'src/moderator/moderator.entity';
import { User } from 'src/user/user.entity';
import { AuthGuard } from '../auth/auth.guard';
import * as bcrypt from 'bcrypt';

@Controller("admin") //admin/createadmin
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // @Post("createmoderator")
  // createModerator(@Body() myobj:CreateModeratorDTO): object {
  //   return this.adminService.createModerator(myobj);
  // }

  // @Post("createstudent")
  // createStudent(@Body() myobj:CreateStudentDTO): object {
  //   return this.adminService.createStudent(myobj);
  // }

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
  // @Post("createadmin")
  //   createAdmin(@Body() myobj:CreateAdminDTO): object {
  //   return this.adminService.createAdmin(myobj);
  //   }

  //   @Get('/getimage/:name')
  //   getImages(@Param('name') name, @Res() res) {
  //   res.sendFile(name,{ root: './uploads' })
  //   }

  //   @Post("createcollaborator")
  //   createCollaborator(@Body() myobj:CreateCollaboratorDTO): object {
  //   return this.adminService.createCollaborator(myobj);
  //   }
  //   @Get('getbyid/:id')
  //   getById(@Param('id') id: number): object {
  //   return this.adminService.getById(id);
  // }

  // @Get('getbynameandid')
  // getByNameAndId(@Query('name') name: string, @Query('id') id: number): object {
  //   return this.adminService.getByNameAndId(name, id);
  // }

  // @Get('getalladmins')
  // getAllAdmins(): object {
  //   return this.adminService.getAllAdmins();
  // }
  // @Delete('removeuser/:id')
  //   removeUser(@Param('id') id: number): object {
  //   return this.adminService.removeUser(id);
  // }
  // @Put("updateadmin/:id")
  //   updateAdmin(@Param('id') id:number, @Body()updateAdminDTO: UpdateAdminDTO):object{
  //     return this.adminService.UpdateAdminid(id, updateAdminDTO);
  //   }

  //   @Patch("updatepassword/:id")
  //   updatePassword(@Param('id') id:number, @Body()updatePasswordDTO: UpdatePasswordDTO):object{
  //     return this.adminService.UpdatePassword(id, updatePasswordDTO);
  //   }


  //   @Patch("update-phone/:email")
  // updatePhone(@Param("email") email: string, @Body() data: UpdatePhoneDTO) {
  //   return this.adminService.updatePhone(email, data);
  // }

  // @Get("null-fullname")
  // getUsersWithNullFullName() {
  //   return this.adminService.usersWithNullFullName();
  // }

  // @Delete("delete/:id")
  // deleteUser(@Param("id") id: string) {
  //   return this.adminService.deleteUser(id);
  // }

  // @Patch("update-status/:id")
  // updateStatus(@Param("id") id: string, @Body("isActive") isActive: boolean) {
  //   return this.adminService.updateStatus(id, isActive);
  // }

  // @Post("createmoderatorwithadmin/:adminid")
  // createAdminWithModerators(@Param('adminid') adminid:number,@Body() moderatordata:ModeratorEntity): object {
  //   return this.adminService.createmoderatorwithadmin(adminid,moderatordata);
  // }
    
  // @Get("getallmoderatorswithadmin/:id")
  // getAllModeratorsWithAdmin(@Param('id') id:string): Promise<AdminEntity[]> {
  //   return this.adminService.getAllModeratorsWithAdmin(id);
  // }

  // @Get("getmoderatorbyadminid/:id")
  // getModeratorByAdminId(@Param('id') id:string): Promise<ModeratorEntity[]> {
  //   return this.adminService.getModeratorByAdminId(id);
  // }

  // @Get("getallmoderators/:id")
  // getAllModerators(@Param('id') id:string): Promise<ModeratorEntity[]> {
  //   return this.adminService.getAllModerators(id);
  // }

  // @UseGuards(AuthGuard)
  // @Post('createuser')
  // async createUser(@Body() userData: User): Promise<User> {
  //   const salt = await bcrypt.genSalt();
  //   const hashedpassword = await bcrypt.hash(userData.password, salt); 
  //   userData.password= hashedpassword;
  //   await this.adminService.sendWelcomeEmail(userData.email, userData.fullName ?? 'User');
  //   return this.adminService.createUser(userData);
  // }

  // @UseGuards(AuthGuard)
  // @Delete('deletemoderatorwithadmin/:id')
  // deleteModeratorWithAdmin(@Param('id') id: string) {
  //   return this.adminService.deleteModerator(id);
  // }

  // @UseGuards(AuthGuard)
  // @Put('updatemoderator/:id')
  // updateModerator(@Param('id') id: string, @Body() moderatorData: ModeratorEntity): Promise<ModeratorEntity> {
  //   return this.adminService.updateModerator(id, moderatorData);
  // }



  // @Post('addadmin')
  //   @UsePipes(new ValidationPipe)
  //   async addUser(@Body() myobj: CreateAdminDTO): Promise<CreateAdminDTO> {
  //       return this.adminService.addAdmin(myobj);
  //   }


  @Post('adduser')
  @UsePipes(new ValidationPipe)
  async addUser(@Body() userData: CreateUserDto): Promise<any> {
    return this.adminService.addUser(userData);
  }

  @Get('getallusers')
  async getAllUsers(): Promise<User[]> {
    return this.adminService.getAllUsers();
  }

  @Get('getuser/:id')
  async getUserById(@Param('id') id: string): Promise<User> {
    return this.adminService.getUserById(id);
  }

  @Put('updateuser/:id')
  @UsePipes(new ValidationPipe)
  async updateUser(@Param('id') id: string, @Body() userData: Partial<CreateUserDto>): Promise<User> {
    return this.adminService.updateUser(id, userData);
  }

  @Delete('removeuser/:id')
  async removeUser(@Param('id') id: string): Promise<any> {
    return this.adminService.removeUser(id);
  }

  @Post('sendtestmail')
  async sendTest(@Body() body: { email: string; name?: string }) {
    await this.adminService.sendWelcomeEmail(body.email, body.name ?? 'User');
    return { ok: true, message: 'Email sent (or queued).' };
  }

}
