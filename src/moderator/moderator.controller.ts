import { Controller, Get } from '@nestjs/common';
import { ModeratorService } from './moderator.service';


@Controller('moderator')
export class ModeratorController {

    constructor(private readonly moderatorService: ModeratorService) {}

    
    @Get()
    getHello(){
        return this.moderatorService.getHello();
    }

    //post/ moderator/ create

}
