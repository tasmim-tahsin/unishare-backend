import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from 'src/uniuser/login.dto';
import { CreateUserDto } from 'src/uniuser/uniuser.dto';
import { UsersService } from 'src/uniuser/users.service';



@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    // ✅ REGISTER
    async register(dto: CreateUserDto) {
        if (dto.password !== dto.confirmPassword) {
            throw new UnauthorizedException('Passwords do not match');
        }

        const salt = await bcrypt.genSalt();
        dto.password = await bcrypt.hash(dto.password, salt);

        const user = await this.usersService.createUser(dto);

        return {
            message: 'User registered successfully',
            userId: user.id,
        };
    }

    // ✅ LOGIN
    async login(dto: LoginDto) {
        const user = await this.usersService.findByEmail(dto.email);

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            id: user.id,
            email: user.email,
            name: user.fullName,
            studentId: user.studentId,
        };

        const token = this.jwtService.sign(payload);

        return token;
    }
}
