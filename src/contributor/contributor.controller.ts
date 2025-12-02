import { Controller, Post, Body, Get, Headers, Query, Param, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { ContributorService } from './contributor.service';
import { CreateContributorDto, LoginDto } from './contributor.dto';
import * as jwt from 'jsonwebtoken';


@Controller('contributor')
export class ContributorController {
  constructor(private readonly contributorService: ContributorService) {}

    //Route 1, creates cont and cont profile
    @Post('create') 
    async create(@Body() dto: CreateContributorDto) {
        return this.contributorService.create(dto);
    }

    //route 2, login + jwt token gen
    @Post('login')
    async login(@Body() dto: LoginDto) {
        return this.contributorService.login(dto);
    }

    //route 3, get cont by id 
    @Get(':id')
    async getContributor(
    @Param('id') id: number,
    @Headers('authorization') token: string
    ) {
        if (!token) throw new HttpException('No token provided', HttpStatus.UNAUTHORIZED);

        try {
            const payload: any = jwt.verify(token, 'testKey');
            return this.contributorService.getContributorById(id);
        } catch (err) {
            throw new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
        }
    }
}
