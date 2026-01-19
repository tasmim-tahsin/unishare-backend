import {
    Controller,
    Post,
    Body,
    Res,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/uniuser/uniuser.dto';
import { LoginDto } from 'src/uniuser/login.dto';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    // ✅ REGISTER
    @Post('register')
    @UsePipes(new ValidationPipe())
    async register(@Body() dto: CreateUserDto) {
        return this.authService.register(dto);
    }

    // ✅ LOGIN
    @Post('login')
    async login(
        @Body() dto: LoginDto,
        @Res({ passthrough: true }) res: Response,
    ) {
        const token = await this.authService.login(dto);

        res.cookie('access_token', token, {
            httpOnly: true,
            secure: false, // true in production
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return {
            message: 'Login successful',
        };
    }
}

