import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class EndStreamDto {
  @ApiProperty()
  @IsString()
  streamKey: string;
}
