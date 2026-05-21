import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString } from "class-validator";

export class RegisterDTO {
  @ApiProperty({ example: "johndoe@example.com" })
  @IsEmail()
  email: string

  @ApiProperty({ example: "superstrongpassword123" })
  @IsString()
  password: string

  @ApiProperty({ example: "https://img.magnific.com/premium-photo/cute-anime-boy-wallpaper_776894-110627.jpg?semt=ais_hybrid&w=740&q=80" })
  @IsOptional()
  @IsString()
  avatarUrl: string

  @ApiProperty({ example: "I am Nerd" })
  @IsOptional()
  @IsString()
  bio: string

  @ApiProperty({ example: "Johnny Walker" })
  @IsString()
  name: string

}
