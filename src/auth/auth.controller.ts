import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
import { PublicRoute } from 'src/common/decorators/public.decorator';

@PublicRoute()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }


  @Post("login")
  async verifyUser(@Body() body: LoginDTO) {
    const result = await this.authService.verifyUser(body);
    return result;
  }

  @Post("register")
  async createUser(@Body() body: RegisterDTO) {
    const userData = await this.authService.createUser(body);
    return userData;
  }
}
