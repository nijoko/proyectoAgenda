import { 
  Controller, 
  Get, 
  Query, 
  BadRequestException, 
  Res, 
  Req, 
  UnauthorizedException 
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Response, Request } from 'express';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  async googleAuth(@Res() res: Response) {
    res.redirect(302, this.authService.getAuthUrl());
  }

  @Get('google/callback')
  async googleCallback(
    @Query('code') code: string,
    @Res() res: Response
  ) {
    if (!code) {
      throw new BadRequestException("Código de autorización no proporcionado");
    }
    
    try {
      const tokens = await this.authService.authenticate(code);
      
      res.cookie('refresh_token', tokens.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 365 * 24 * 60 * 60 * 1000
      });

      // Redirigir directamente sin usar @Redirect()
      res.redirect(302, `http://localhost:3000/auth/callback?access_token=${tokens.access_token}`);
    } catch (error) {
      res.redirect(302, 'http://localhost:3000/error?message=authentication_failed');
    }
  }

  @Get('refresh')
  async refreshToken(
    @Req() req: Request,
    @Res() res: Response
  ) {
    const refreshToken = req.cookies['refresh_token'];
    
    if (!refreshToken) {
      return res.status(401).json({ error: 'Sesión expirada' });
    }

    try {
      const newTokens = await this.authService.refreshAccessToken(refreshToken);
      res.json({ access_token: newTokens.access_token });
    } catch (error) {
      res.clearCookie('refresh_token');
      res.status(401).json({ error: 'Error al renovar sesión' });
    }
  }
}