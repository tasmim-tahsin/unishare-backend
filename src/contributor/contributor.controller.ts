import { Controller, Post, Body, Get, Headers, Patch, Delete, Param, HttpException, HttpStatus, UseInterceptors, UploadedFile, } from '@nestjs/common';
import { ContributorService } from './contributor.service';
import { CreateContributorDto, LoginDto, UpdateContributorDto, UpdateProfileDto, AddMaterialDto } from './contributor.dto';
import * as jwt from 'jsonwebtoken';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname, join } from 'path';
import { diskStorage } from 'multer';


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

    //route 6 update profile of contributpr - one to one (contributor - contributor-profile)
    @Patch(':id/profile/update')
    @UseInterceptors(FileInterceptor('profilePicture', {
        storage: diskStorage({ 
            //destination: 'profile_pictures',
            destination: (req, file, cb) => {
                const uploadPath = join(process.cwd(), 'src', 'contributor', 'profile_pictures');
                cb(null, uploadPath);
            },
            filename: (req, file, cb) => {
                const contributorId = req.params.id;
                const fileExt = extname(file.originalname);
                cb(null, `profile_${contributorId}${fileExt}`);
            },
        }),
        fileFilter: (req, file, cb) => {
            const allowedMimeTypes = ['image/jpg', 'image/png'];
            if (!allowedMimeTypes.includes(file.mimetype)) {
                return cb(new HttpException('Only JPG and PNG files are allowed!', HttpStatus.BAD_REQUEST), false);
            }
            cb(null, true);
        },
    }))
    async updateProfile(
    @Param('id') id: number,
    @Body() dto: UpdateProfileDto,
    @UploadedFile() profilePicture?: Express.Multer.File,) {
        return this.contributorService.updateProfile(id, dto, profilePicture);
    }

    //route 7 contributor adds materials - one to many 
    @Post(':id/addmaterial')
    async addMaterial(
    @Param('id') id: number,
    @Body() dto: AddMaterialDto,) {
        return this.contributorService.addMaterial(id, dto);
    }

    //route 8 cont deletes materials - one to many rltn
    @Delete(':contributorId/removematerial')
    async removeMaterial(
    @Param('contributorId') contributorId: number,
    @Body('materialId') materialId: number,) {
        return this.contributorService.removeMaterial(contributorId, materialId);
    }
}

