import { Injectable } from '@nestjs/common';
import { CreateContributorDTO, PostReDto } from './moderator.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModeratorEntity } from './moderator.entity';

@Injectable()
export class ModeratorService {


  constructor(@InjectRepository(ModeratorEntity) private moderatorRepo: Repository<ModeratorEntity>){}
   
    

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



}
