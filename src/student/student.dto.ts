import { IsNotEmpty ,IsAlpha ,IsEmail ,Matches ,IsString , MinLength, MaxLength, IsInt, Min } from "class-validator";

export class UserDto{

  @IsNotEmpty()
  @IsAlpha()
  @IsString()
  @MaxLength(100)
  fullname:string

//   @IsNotEmpty()
//   @IsEmail()
//  @Matches(/@aiub\.edu$/, { message: 'Email must be an AIUB email (aiub.edu)' })
//  email:string;

//  @IsNotEmpty()
//   @IsString()
//   @MinLength(6, { message: 'Password must be at least 6 characters long' })
//   @Matches(/[A-Z]/, { message: 'Password must have one Upercase letter' })
//   password: string;

//  @IsNotEmpty()
//   @IsString()
//   @Matches(/^(male|female)$/i, { message: 'Gender must be either male or female' })
//   gender: string;

  // @IsNotEmpty()
  // @IsString()
  // @Matches(/^[0-9]+$/, { message: 'Phone number must contain only numbers' })
  // phoneNumber: string;

 @IsNotEmpty()
  @IsInt()
  @Min(0)
  age: number;

 @Matches(/^(active|inactive)$/i, {
    message: "Status must be either active or inactive",
  })
  status: string;





}

