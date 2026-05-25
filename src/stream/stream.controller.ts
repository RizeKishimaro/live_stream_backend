import { Controller, Get, Post, Req, } from '@nestjs/common';
import { StreamService } from './stream.service';
import { ApiBearerAuth, } from '@nestjs/swagger';
import type { ExpressRequest } from 'src/common/types/request.type';

@ApiBearerAuth()
@Controller('stream')
export class StreamController {
  constructor(private readonly streamService: StreamService) { }

  @Get()
  async getStreams() {
    const streams = await this.streamService.getStreams();
    return streams
  }

  @Post()
  async createStream(@Req() req: ExpressRequest) {
    const userId = req.user.id
    const streams = await this.streamService.createStream(userId);
    return streams;
  }
}
