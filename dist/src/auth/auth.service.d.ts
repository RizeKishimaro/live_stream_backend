import { HttpStatus } from '@nestjs/common';
import { PrismaService } from "../lib/prisma/prisma.service";
import { LoginDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from './dto/register.dto';
export declare class AuthService {
    private readonly prismaService;
    private readonly jwtService;
    constructor(prismaService: PrismaService, jwtService: JwtService);
    verifyUser(body: LoginDTO): Promise<{
        status: number;
        message: string;
        access_token: string;
    }>;
    createUser(body: RegisterDTO): Promise<{
        id: string;
        status: HttpStatus;
        message: string;
    }>;
}
