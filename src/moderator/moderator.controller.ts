import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UploadedFile, UseInterceptors} from '@nestjs/common';
import { ModeratorService} from './moderator.service';
import { CreateContributorDTO, CreateUserDto, PostReDto } from './moderator.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, MulterError } from 'multer';
import { ModeratorEntity } from './moderator.entity';
import { StudentEntity } from 'src/student/student.entity';

@Controller('moderator')
export class ModeratorController {

    constructor(private readonly moderatorService: ModeratorService) {}

    
    @Get()
    getHello(){
        return this.moderatorService.getHello();
    }

    @Get('getResource/:id')
    getResource(@Param('id') id: number): object {
    return this.moderatorService.getResource(id);
  }

  @Post("createcontributor")
  createContributor(@Body() myobj:CreateContributorDTO): object {
    return this.moderatorService.createContributor(myobj);
  }


  @Get('getbyid/:id')
  getById(@Param('id') id: number): object {
    return this.moderatorService.getById(id);
  }


  // @Post('upload_file')
  // postReasource(@Body() postRe: PostReDto){
  //    const upload = this.moderatorService.newPost(postRe);
  //    return upload;


  // }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: (req, file, cb) => {
        
        if (file.originalname.match(/^.*\.pdf$/)) {
          cb(null, true);
        } else {
          cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'Imgae only'), false);
          
        }
      },
      limits: { fileSize: 5*1024*1024 }, // max size
      storage: diskStorage({
        destination: './src/moderator/uploads', 
        filename: (req, file, cb) => {
          cb(null, Date.now() + '-' + file.originalname);
        },
      }),
    }),
  )

  postReasource(@Body() postRe: PostReDto,
  @UploadedFile() file: Express.Multer.File): object {
    console.log(postRe.originalname);
    postRe.fileName=postRe.fileName;

    return this.moderatorService.createPost(postRe);
     
    
   
  }

  @Get('listall')
  getDetails(): object {
    return this.moderatorService.getDetails();
  }


  //LabTask-3

  @Post("create")
  create(@Body() data: CreateUserDto) {
    return this.moderatorService.createUser(data);
  }

  
  @Get("search")
  search(@Query("name") name: string) {
    return this.moderatorService.searchByFullName(name);
  }

  


  // Delete user 
  @Delete(":username")
  deleteUser(@Param("username") username: string) {
  return this.moderatorService.deleteByUsername(username);
}


@Patch(":username/status")
updateStatus(
  @Param("username") username: string,
  @Body("isActive") isActive: boolean
) {
  return this.moderatorService.updateStatus(username, isActive);
}






//CreateStudentWithmoderator(OneTomany Example)
@Post('createstudentwithmoderator/:moderatorid')
createStudentWithModerator(@Param('moderatorid') adminid: number, @Body() studentdata: StudentEntity): object {
  return this.moderatorService.createStudentWithModerator(adminid, studentdata)

}


@Get('listallstudentwithmoderator/')
getAllStudentWithModerator(): Promise<ModeratorEntity[]>{
  return this.moderatorService.getAllStudentWithModerator()
}









//find user by username
@Get(":username")
findByUsername(@Param("username") username: string) {
  return this.moderatorService.getByUsername(username);
}




@Get(":id")
findById(@Param("id") id: number) {
  return this.moderatorService.getById(id);
}

  

   
}

// return {
//   message: 'PDF uploaded successfully!',
//   fileName: file.filename,
//   path: file.path,
//   size: file.size + ' bytes',
// };











// @Post('upload')
// @UseInterceptors(
//   FileInterceptor('file', {
//     fileFilter: (req, file, cb) => {
//       // Allow only .pdf files
//       if (file.originalname.match(/^.*\.pdf$/)) {
//         cb(null, true);
//       } else {
//         cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'pdf'), false);
//       }
//     },
//     limits: { fileSize: 5 * 1024 * 1024 }, // optional: 5MB max
//     storage: diskStorage({
//       destination: './src/moderator/uploads', 
//       filename: (req, file, cb) => {
//         cb(null, Date.now() + '-' + file.originalname);
//       },
//     }),
//   }),
// )
// uploadFile(@UploadedFile() file: Express.Multer.File) {
//   return {
//     message: 'PDF uploaded successfully!',
//     fileName: file.filename,
//     path: file.path,
//     size: file.size + ' bytes',
//   };
// }



















  // @Patch('updatepassword/:id')
  // updatePassword(
  //   @Param('id') id: number,
  //   @Body('password') password: string,
  // ): object{
  //   return this.moderatorService.updatePassword(id, password);
  // }


 
    


