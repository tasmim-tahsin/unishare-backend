import { IsString, IsEmail, IsAlpha, Matches, IsNotEmpty, IsNumberString, IsBoolean, IsBooleanString, IsAlphanumeric, IsOptional, IsNumber, IsEnum } from 'class-validator';
// export class CreateAdminDTO{
//     @IsNotEmpty()
//     @Matches(/^[A-Za-z\s]+$/)
//     name: string;

//     @IsNotEmpty()
//     @IsEmail()
//     @Matches(/^[A-Za-z0-9._%+-]+@xyz\.com$/)
//     email: string;

//     @IsNotEmpty()
//     @Matches(/^[0-9]{10,17}$/)
//     nidNumber: string;
// }

export class CreateAdminDTO{
    @IsOptional()
    @IsString()
    fullName:string;

    @IsEmail()
    email:string;

    @IsString()
    password:string;

    @IsNumber()
    phone:number;

    @IsOptional()
    @IsBoolean()
    isActive:boolean;
}

export class UpdatePhoneDTO{
    @IsNumber()
    phone:number;
}
export class CreateModeratorDTO{
    name:string;
    username:string
    password:string;
}
export class CreateStudentDTO{
    name:string;
    username:string;        
    password:string;
    email:string;
}
export class CreateCollaboratorDTO{
    name:string;
    username:string
    password:string;
}
export class UpdateAdminDTO{
    name:string;
    username:string;
    password:string;
}
export class UpdatePasswordDTO{
    oldpassword:string;
    newpassword:string;
}
export class loginDTO{
    @IsEmail()
    email:string;

    @IsString()
    password:string;
}
