import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContributorDTO, CreateUserDto, PostReDto } from './moderator.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { CreateContributorEntity, ModeratorEntity, UserEntity } from './moderator.entity';
import { promises } from 'dns';
import { StudentEntity } from 'src/student/student.entity';
import { CommonUserEntity } from 'src/user/user.entity';

@Injectable()
export class ModeratorService {


  constructor(
    @InjectRepository(ModeratorEntity) private moderatorRepo: Repository<ModeratorEntity>,

    @InjectRepository(UserEntity) private userRepo: Repository<UserEntity>,
    
    @InjectRepository(StudentEntity) private studentRepo: Repository<StudentEntity>,

    @InjectRepository(CreateContributorEntity) private contributorRepo : Repository<CreateContributorEntity>,

    @InjectRepository(CommonUserEntity) private commonuserRepo : Repository <CommonUserEntity>
  ){}
   
    

    //get method for testing 
    getHello(): string {
        return 'hello  from gethello!';

    }

    getResource(id: number): object {
        return {message: `Resource details for ID: ${id}`, Details: {id: id, name: 'HCI', category: 'Book'}};
      }


      createContributor(myobj:CreateContributorDTO): object {
        return {message: 'Contributor Created!', contributorDetails: myobj};
      }


      getById(id: number): object {
        return {
          message: `Resource details for ID: ${id}`,
          resourceDetails: { id: id, title: 'JavaScript Basics', status: 'approved' }
        };
      }



      newPost(postRe: PostReDto) {
        //
        console.log('Upolad', postRe);
        return {message: "Upload success!!"
        }
      }

      async createPost(postRe: PostReDto) {
        return this.moderatorRepo.save(postRe);
      }

      getDetails(): Promise<ModeratorEntity[]>{
        return this.moderatorRepo.find();
      }



      // updatePassword(id: number, password: string): object{
      //   return{
      //     message: 'Password Updated for id: ${id}',
      //     newPassword: password
      //   }
      // }

   

//Lab-3
    // Create a new user
  
    async createUser(data: CreateUserDto ){
      const user = this.userRepo.create(data);
      return this.userRepo.save(user);

    }


      
    async searchByFullName(sub: string) {
    return this.userRepo.find({
      where: { fullName: Like(`%${sub}%`) }
    });
    }


     
      async getByUsername(username: string) {
      const user = await this.userRepo.findOne({
      where: { username: username },
      });
    
      if (!user) {
        throw new NotFoundException(
          `User with username '${username}' not found`,
        );
      }
    
      return user;
     }


    
   async deleteByUsername(username: string) {
   const result = await this.userRepo.delete({ username });

   if (result.affected===0) {
   throw new NotFoundException(`User with username '${username}' not found`);
   }

   return { message: `User '${username}' deleted successfully` };
  }


  async updateStatus(username: string, isActive: boolean) {
    const user = await this.userRepo.findOne({ where: { username } });
  
    if (!user) {
      throw new NotFoundException(`User with username '${username}' not found`);
    }
  
    user.isActive = isActive;
    return this.userRepo.save(user);
  }



  async deleteById(id: number) {
    const result = await this.userRepo.delete({ id });
 
    if (!result) {
    throw new NotFoundException(`User with username '${id}' not found`);
    }
 
    return { message: `User '${id}' deleted successfully` };
   }



   async createStudentWithModerator(moderatorid: number, studentdata: StudentEntity): Promise<StudentEntity> {

    const moderator = await this.moderatorRepo.findOneBy({id:moderatorid})
    if (moderator  != null ){
      studentdata.moderator= moderator;
      return this.studentRepo.save(studentdata);
    }
    else{
      throw new Error('Moderator not found')
    }


   }

   getAllStudentWithModerator(): Promise<ModeratorEntity[]>{
    return this.moderatorRepo.find({relations: ['student']});

   }
    
    

    




}
