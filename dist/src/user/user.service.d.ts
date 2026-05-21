import { PrismaService } from "../lib/prisma/prisma.service";
export declare class UserService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    getAllUsers(): Promise<{
        status: number;
        message: string;
        data: {
            id: string;
            name: string;
            email: string;
            isActive: boolean;
            avatarUrl: string | null;
        }[];
    }>;
}
