import { Injectable } from '@nestjs/common';
import { CreateContributorDTO } from './moderator.dto';

@Injectable()
export class ModeratorService {
   
    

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



}
