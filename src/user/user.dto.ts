import { IsEmail, IsNotEmpty, IsOptional } from "class-validator";

export class CreateUserDto {
    
    @IsNotEmpty({ message: 'Full name is required' })
    fullName: string;

    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @IsNotEmpty({ message: 'User type is required' })
    userType: 'student' | 'contributor' | 'admin' | 'moderator';

    @IsNotEmpty({ message: 'Password is required' })
    password: string;
}
export class LoginDto {
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;
    @IsNotEmpty({ message: 'Password is required' })
    password: string;
}

export class UpdateUserDto {
    
    @IsOptional()
    fullName: string;

    @IsOptional()
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @IsOptional()
    userType:'student' | 'contributor' | 'admin' | 'moderator';
}