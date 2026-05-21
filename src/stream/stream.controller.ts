import { Controller, Get, UseGuards } from '@nestjs/common';
import { StreamService } from './stream.service';
import { ApiBearerAuth, ApiCreatedResponse, ApiResponse } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('stream')
export class StreamController {
  constructor(private readonly streamService: StreamService) { }

  @Get()

  async getStreams() {
    const streams = await this.streamService.getStreams();
    return streams
  }
}
