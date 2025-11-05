import { Body, Controller, Get, Param, Post} from '@nestjs/common';
import { ModeratorService} from './moderator.service';
import { CreateContributorDTO } from './moderator.dto';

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


 
    

}
