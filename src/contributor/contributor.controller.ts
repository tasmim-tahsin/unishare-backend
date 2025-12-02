import { Controller, Post, Body, Get, Headers, Patch, Delete, Param, HttpException, HttpStatus, } from '@nestjs/common';
import { ContributorService } from './contributor.service';
import { CreateContributorDto, LoginDto, UpdateContributorDto } from './contributor.dto';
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

    //route 4 , updating name or email
    @Patch('update/:id')
    async updateContributor(
    @Param('id') id: number,
    @Body() dto: UpdateContributorDto
    ) {
        return this.contributorService.updateContributor(id, dto);
    }

    //route 5, delete contributor
    @Delete('delete/:id')
    async deleteContributor(
    @Param('id') id: number,
    @Body('password') password: string) {
        return this.contributorService.deleteContributor(id, password);
    }

}
