import { Controller, Post, Body } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./create-user.dto";

@Controller("users")
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post("signup")
    async signup(@Body() dto: CreateUserDto) {
        const user = await this.usersService.createUser(dto);

        return {
            message: "User created successfully",
            userId: user.id,
        };
    }
}
