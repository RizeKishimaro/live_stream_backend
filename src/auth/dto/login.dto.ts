import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginDTO {
  @ApiProperty({ example: "johndoe@example.com", description: "This is Email" })
  @IsEmail()
  email: string

  @ApiProperty({ example: "strongpassword123", description: "Enter your password here." })
  @IsString()
  password: string
}
