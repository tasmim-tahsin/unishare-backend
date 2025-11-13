import { Controller, Post ,Body ,Get ,Param, UseInterceptors, UploadedFile, Res} from '@nestjs/common';
import { StudentService } from './student.service';
import {UserDto } from './student.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { MulterError ,diskStorage  } from 'multer';


@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

// @Post('register')
// register(@Body() student: RegisterDto) {
//     return this.studentService.registerUser(student);
//   }
 

@Post ('register_user')
  userRegister (@Body() user:UserDto){
    return this.studentService.registerUser(user);

  }



   @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: (req, file, cb) => {
        
        if (file.originalname.match(/^.*\.(jpg|jpeg|png|webp|pdf)$/)) {
          cb(null, true);
        } else {
          cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'file'), false);
        }
      },
      limits: { fileSize: 2*1024*1024 }, 
      storage: diskStorage({
        destination: './uploads', // Folder for saving files
        filename: (req, file, cb) => {
          cb(null, Date.now() + '-' + file.originalname);
        },
      }),
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return {
      message: 'File uploaded successfully!',
      fileName: file.filename,
      path: file.path,
      size: file.size + ' bytes',
    };
  }
}
  // ----------------------
  // Fetch Uploaded File
  // ----------------------
  // @Get('getfile/:name')
  // getFile(@Param('name') name: string, @Res() res: Response) {
  //   res.sendFile(name, { root: './uploads' });
  // }






// function diskStorage(arg0: {
//   destination: string; // Folder for saving files
//   filename: (req: any, file: any, cb: any) => void;
// }): any {
//   throw new Error('Function not implemented.');
// }
 /* @Get(':id')
  getStudentById(@Param('id') id: string) {
    return this.studentService.getStudentById(id);
  }
}*/

