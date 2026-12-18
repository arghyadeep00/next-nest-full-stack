import {
  Body,
  Controller,
  Get,
  Post,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("api/admin/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() data: any) {
    return this.authService.login(data);
  }

  @Post("signup")
  signup(@Body() data: any) {
    return this.authService.signup(data);
  }

  @Post("logout")
  logout() {
    return this.authService.logout();
  }

  @Post("login-attempts")
  loginAttempts() {
    return this.authService.loginAttempts();
  }

  @Post("refresh")
  refresh() {
    return this.authService.refresh();
  }
}
