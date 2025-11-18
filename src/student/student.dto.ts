import { IsNotEmpty ,IsAlpha ,IsEmail ,Matches ,IsString , MinLength } from "class-validator";

export class UserDto{

  @IsNotEmpty()
  @IsAlpha()
  fullname:string

@IsNotEmpty()
 @IsEmail()
 @Matches(/@aiub\.edu$/, { message: 'Email must be an AIUB email (aiub.edu)' })
 email:string;

 @IsNotEmpty()
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @Matches(/[A-Z]/, { message: 'Password must have one Upercase letter' })
  password: string;

 @IsNotEmpty()
  @IsString()
  @Matches(/^(male|female)$/i, { message: 'Gender must be either male or female' })
  gender: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^[0-9]+$/, { message: 'Phone number must contain only numbers' })
  phoneNumber: string;







}