import { PrismaService } from "../lib/prisma/prisma.service";
export declare class StreamService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    getStreams(): Promise<{
        id: string;
        streamKey: string;
        streamUrl: string | null;
        streamerId: string;
        streamAt: Date;
        endedAt: Date;
    }[]>;
}
