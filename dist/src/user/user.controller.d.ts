import { UserService } from './user.service';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getAllUser(): Promise<{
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
