import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/lib/prisma/prisma.service';
import { UpdateStreamDto } from './dto/update-stream.dto';
import { CreateStreamDto } from './dto/create-stream.dto';

@Injectable()
export class StreamService {
  constructor(private readonly prismaService: PrismaService) { }

  async getStreams() {
    const streams = await this.prismaService.stream.findMany({
      where: {}
    })
    return streams;
  }

  async createStream(userId: string, dto: CreateStreamDto) {
    const streamer = await this.prismaService.user.count({
      where: { id: userId }
    })
    if (!streamer) throw new BadRequestException("Streamer Not Found.")
    const streamKey = this.createCustomUniqueString(["stream", "live", "video", "streaming"])
    const streamUrl = `http://localhost/hls/${streamKey}.m3u8`

    const streams = await this.prismaService.stream.create({
      data: {
        streamerId: userId,
        streamKey,
        streamUrl,
        title: dto.title,
        description: dto.description,
        coverArt: dto.coverArt ? dto.coverArt : null
      }
    })

    return streams;
  }

  createCustomUniqueString(words: string[]): string {
    // 1. Define your custom alphabet/character pool
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "-_";

    // Combine them into one master pool
    const characterPool = lowercase + uppercase + numbers + symbols;

    // 2. Pick a couple of random words from your array
    const sampleSize = Math.min(2, words.length);
    const chosenWords: string[] = [];
    for (let i = 0; i < sampleSize; i++) {
      const randomIndex = Math.floor(Math.random() * words.length);
      chosenWords.push(words[randomIndex]);
    }
    const baseString = chosenWords.join("-");

    // 3. Generate a unique suffix of a specific length (e.g., 8 characters)
    // using ONLY the character pool defined above
    const suffixLength = 8;
    let uniqueSuffix = "";

    for (let i = 0; i < suffixLength; i++) {
      const randomIndex = Math.floor(Math.random() * characterPool.length);
      uniqueSuffix += characterPool[randomIndex];
    }

    // 4. Combine your word base with the custom unique string
    return `${baseString}_${uniqueSuffix}`;
  }

  async endStream(userId, body) {
    const stream = await this.prismaService.stream.findFirst({
      where: {
        streamerId: userId,
        streamKey: body.streamKey
      }
    })
    if (!stream) throw new BadRequestException("Stream Not Found.")
    const streams = await this.prismaService.stream.update({
      where: {
        id: stream.id
      },
      data: {
        isEnded: true
      }
    })
    return streams

  }

  async updateStreamData(userId: string, id: string, dto: UpdateStreamDto) {
    const stream = await this.prismaService.stream.count({ where: { id, streamerId: userId } })
    if (!stream) throw new BadRequestException("Stream Not Found.");
    const streams = await this.prismaService.stream.update({
      where: {
        id
      },
      data: {
        title: dto.title,
        description: dto.description,
        coverArt: dto.coverArt
      }
    })
    return streams

  }

  async deleteStreamKey(userId: string, streamId: string) {
    try {
      const isValid = await this.prismaService.stream.count({
        where: {
          id: streamId,
          streamerId: userId
        }
      })
      if (!isValid) throw new BadRequestException("Stream Not Found.")
      await this.prismaService.stream.delete({
        where: {
          id: streamId
        }
      })
      return {
        status: 204,
        message: "Stream Deleted Successfully"
      }
    } catch (error) {
      throw new BadRequestException("Stream Not Found.")
    }
  }

}
