import { Controller, Post, Body, Get, Query, Param } from '@nestjs/common';
import { ContributorService } from './contributor.service';

import { CreateContDto, FindContDto } from './contributor.dto';

@Controller('contributor')
export class ContributorController {
  constructor(private readonly contributorService: ContributorService) {}

    @Post('create')
    createContributor(@Body() createContDto: CreateContDto) {
        console.log(createContDto)
        return this.contributorService.createContributor(createContDto);
    }

    @Get('find')
    findContributor(@Query() findContDto: FindContDto) {
        console.log(findContDto);
        return this.contributorService.findContributor(findContDto);
    }

}
