import { SubscribeMessage, WebSocketGateway, WebSocketServer, WsException } from '@nestjs/websockets';
import { GatewayService } from './gateway.service';
import { Server, Socket } from 'socket.io';
import { JoinRoomDTO, SocketMapUsers } from 'src/common/types/socket.types';
import { PrismaService } from 'src/lib/prisma/prisma.service';

@WebSocketGateway({
  cors: true, transports: ['websocket', "polling"],
})
export class GatewayGateway {
  constructor(
    private readonly gatewayService: GatewayService,
    private readonly prisma: PrismaService

  ) { }
  @WebSocketServer()
  server: Server;

  private socketUsers: Map<string, SocketMapUsers> = new Map();

  afterInit(server) {
    console.log('Gateway initialized');
  }
  async handleConnection(data: JoinRoomDTO, client: Socket) {
    if (!data.streamId || !data.userId) throw new WsException("Invalid Data, steamId or userId is required to join.")
    const user = await this.prisma.user.findUnique({
      where: {
        id: data.userId
      },
      select: {
        id: true,
        avatarUrl: true,
        name: true,
      }
    })
    if (!user) throw new WsException("User Not Found.")
    client.join(data.streamId);
    this.socketUsers.set(client.id, { socketId: client.id, roomId: data.streamId, userId: data.userId, id: user.id, name: user.name, avatarUrl: user.avatarUrl, client })
    return {
      succcess: true,
      roomId: data.streamId,
      userId: data.userId
    }
  }
  handleDisconnect(client: Socket) {
    this.socketUsers.delete(client.id)
    console.log("Someone disconnected from server")
  }

  @SubscribeMessage('chat:message')
  handleMessage(client: Socket, payload: any) {
    const clientData = this.socketUsers.get(client.id);
    if (!clientData) throw new WsException("Invalid Data, steamId or userId is required to join.");
    this.gatewayService.handleMessage(this.server, payload, clientData);
  }
}
