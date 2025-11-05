
export class CreateAdminDTO{
    readonly name:string;
    readonly username:string;
    readonly password:string;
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