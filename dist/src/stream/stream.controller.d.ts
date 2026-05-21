import { StreamService } from './stream.service';
export declare class StreamController {
    private readonly streamService;
    constructor(streamService: StreamService);
    getStreams(): Promise<{
        id: string;
        streamKey: string;
        streamUrl: string | null;
        streamerId: string;
        streamAt: Date;
        endedAt: Date;
    }[]>;
}
