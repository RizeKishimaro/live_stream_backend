import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    verifyUser(body: LoginDTO): Promise<{
        status: number;
        message: string;
        access_token: string;
    }>;
    createUser(body: RegisterDTO): Promise<{
        id: string;
        status: import("@nestjs/common").HttpStatus;
        message: string;
    }>;
}
