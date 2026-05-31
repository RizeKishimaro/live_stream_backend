import { Body, Controller, Delete, Get, Param, Post, Put, Req, } from '@nestjs/common';
import { StreamService } from './stream.service';
import { ApiBearerAuth, ApiParam, } from '@nestjs/swagger';
import type { ExpressRequest } from 'src/common/types/request.type';
import { EndStreamDto } from './dto/end-stream.dto';
import { UpdateStreamDto } from './dto/update-stream.dto';
import { CreateStreamDto } from './dto/create-stream.dto';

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
  async createStream(@Req() req: ExpressRequest, @Body() dto: CreateStreamDto) {
    const userId = req.user.id
    const streams = await this.streamService.createStream(userId, dto);
    return streams;
  }

  @Post('end')
  async endStream(@Req() req: ExpressRequest, @Body() body: EndStreamDto) {
    const userId = req.user.id
    const streams = await this.streamService.endStream(userId, body);
    return streams;
  }

  @ApiParam({ name: "id", description: "Stream ID to Update", required: true, example: "asdf" })
  @Put(':id')
  async updateStreamData(@Param('id') id: string, @Body() dto: UpdateStreamDto, @Req() req: ExpressRequest) {
    const userId = req.user.id;
    const data = await this.streamService.updateStreamData(userId, id, dto);
    return data;

  }

  @ApiParam({ name: "id", example: "1", description: "This is Stream ID", required: true, type: "string" })
  @Delete(':id')
  async deleteStreamKey(@Param('id') streamId: string, @Req() req: ExpressRequest) {
    const userId = req.user.id
    await this.streamService.deleteStreamKey(userId, streamId);
    return {
      status: 204,
      message: "Stream Deleted Successfully"
    };
  }
}
