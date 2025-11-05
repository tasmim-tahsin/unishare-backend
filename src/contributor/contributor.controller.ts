import { Controller, Post, Body, Get, Query, Param } from '@nestjs/common';
import { ContributorService } from './contributor.service';

import { CreateDto, FindDto } from './contributor.dto';

@Controller('contributor')
export class ContributorController {
  constructor(private readonly contributorService: ContributorService) {}

    @Post('create')
    create(@Body() createDto: CreateDto) {
        console.log(createDto)
        return this.contributorService.create(createDto);
    }

    @Get('find')
    find(@Query() findDto: FindDto) {
        console.log(findDto);
        return this.contributorService.find(findDto);
    }

    @Get('findid/:id')
    findId(@Param('id') id: string){
        return this.contributorService.findId(id)
    }
}
