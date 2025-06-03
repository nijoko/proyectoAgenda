import { Controller, Get, Query, Res, BadRequestException } from '@nestjs/common';
import { ProfesionalAuthService } from './profesional-auth.service';
import { Response } from 'express';

@Controller('api/auth/profesional')
export class ProfesionalAuthController {
  constructor(private readonly authService: ProfesionalAuthService) {}

  @Get()
  async auth(@Res() res: Response) {
    res.redirect(302, this.authService.getAuthUrl());
  }

  @Get('callback')
  async callback(@Query('code') code: string, @Res() res: Response) {
    if (!code) {
      throw new BadRequestException('Código de autorización faltante');
    }

    try {
      const tokens = await this.authService.authenticate(code);
      
      // Redirigir al frontend con tokens
      res.redirect(302, 
        `${process.env.FRONTEND_PROFESIONAL_CALLBACK_URI}?` +
        `access_token=${tokens.access_token}&` +
        `refresh_token=${tokens.refresh_token}`
      );
    } catch (error) {
      res.redirect(302, `${process.env.FRONTEND_ERROR_URI}?error=auth_failed`);
    }
  }
}