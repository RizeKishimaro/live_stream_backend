import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Server } from 'socket.io';
import { SendMessageDTO, SocketMapUsers } from 'src/common/types/socket.types';
import { PrismaService } from 'src/lib/prisma/prisma.service';

@Injectable()
export class GatewayService {
  constructor(
    private readonly prisma: PrismaService,
    @InjectQueue('comment') private readonly commentQueue: Queue
  ) { }
  handleMessage(server: Server, data: SendMessageDTO, clientData: SocketMapUsers) {
    this.commentQueue.add('comment', data);
    server.to(clientData.roomId).emit('chat:message', {
      id: clientData.id,
      name: clientData.name,
      avatarUrl: clientData.avatarUrl,
      message: data.message,
      roomId: clientData.roomId
    })
  }
}
