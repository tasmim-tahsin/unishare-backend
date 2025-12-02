import { Controller, Post, Body, Get, Query, Param, HttpException, HttpStatus } from '@nestjs/common';
import { ContributorService } from './contributor.service';
import { CreateContributorDto } from './contributor.dto';


@Controller('contributor')
export class ContributorController {
  constructor(private readonly contributorService: ContributorService) {}

    //Route 1, creates cont and cont profile
    @Post('create') 
    async create(@Body() dto: CreateContributorDto) {
    return this.contributorService.create(dto);
  }
}
