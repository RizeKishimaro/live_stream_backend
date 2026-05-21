import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/lib/prisma/prisma.service';
import * as bcrypt from "bcrypt";
import { LoginDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RegisterDTO } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly jwtService: JwtService
  ) { }

  async verifyUser(body: LoginDTO) {
    const user = await this.prismaService.user.findUnique({
      where: {
        email: body.email
      }
    })
    if (!user) throw new BadRequestException("Invalid Email/Password.");
    const isMatch = await bcrypt.compare(body.password, user.password)
    if (!isMatch) throw new BadRequestException("Invalid Email/Password.")
    const userPayload = { id: user.id, email: user.email, isActive: user.isActive }
    const accessToken = await this.jwtService.signAsync(userPayload)

    return {
      status: 200,
      message: "You're authorized",
      access_token: accessToken,
    }
  }

  async createUser(body: RegisterDTO) {
    const isExisted = await this.prismaService.user.count({
      where: {
        email: body.email
      }
    })
    if (isExisted) throw new BadRequestException("Please use Different Email.")
    const encryptedPassword = await bcrypt.hash(body.password, 10);
    const createdUser = await this.prismaService.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: encryptedPassword,
        avatarUrl: body.avatarUrl ?? null,
        bio: body.bio ?? null
      }
    })
    return {
      id: createdUser.id,
      status: HttpStatus.CREATED,
      message: "User Account Created!",
    };
  }
}
