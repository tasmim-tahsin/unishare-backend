import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, ValidateNested, Matches } from 'class-validator';
import { Type } from 'class-transformer';


export class CreateProfileDto {

    @IsOptional()
    @IsString()
    department: string;

    @IsOptional()
    @IsString()
    semester?: string;

    @IsOptional()
    @IsString()
    @Matches(/^01\d{9}$/, {message: 'Phone number must be 11 digits and start with 01',})
    phone?: string;
}

export class CreateContributorDto {
    @IsNotEmpty({message: 'Name cant be empty!'})
    @IsString()
    name: string;

    @IsEmail({}, {message: 'Valid email address is required!'})
    email: string;

    @IsString()
    @MinLength(6, { message: 'Password must be at least 6 characters!'})
    password: string;

    @ValidateNested()
    @Type(() => CreateProfileDto)
    profile: CreateProfileDto;
    }

export class LoginDto {
    @IsEmail({}, {message: 'Valid email address is required!'})
    email: string;

    @IsNotEmpty({message: 'password cant be empty!'})
    @IsString()
    password: string;
}

export class UpdateContributorDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsEmail({}, { message: 'Valid email address is required!' })
    email?: string;
}

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  semester?: string;

  @IsOptional()
  @IsString()
  @Matches(/^01\d{9}$/, { message: 'Phone number must be 11 digits and start with 01' })
  phoneNumber?: string;
}