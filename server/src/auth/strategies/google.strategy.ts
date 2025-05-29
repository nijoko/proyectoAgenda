import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service'; // Asume que tienes un AuthService

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService, // Inyecta tu AuthService
  ) {
    super({
      clientID: configService.get<string>('GOOGLE_CLIENT_ID'),
      clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET'),
      callbackURL: configService.get<string>('GOOGLE_REDIRECT_URI'),
      scope: ['profile', 'email', 'https://www.googleapis.com/auth/calendar'], // MUY IMPORTANTE: Incluir el scope de Calendar
      accessType: 'offline', // ¡CLAVE! Esto solicita un refresh_token
      prompt: 'consent', // CLAVE: Asegura que el usuario vea la pantalla de consentimiento y reciba refresh_token incluso si ya autorizó.
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string, // <-- ¡Aquí está el refresh_token!
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { name, emails, photos, id } = profile;
    const user = {
      googleId: id,
      email: emails[0].value,
      firstName: name.givenName,
      lastName: name.familyName,
      picture: photos[0].value,
      accessToken,
      refreshToken, // <-- Guardamos este token temporalmente aquí
    };

    // Aquí es donde llamas a tu AuthService para manejar el login/registro
    // y almacenar el refresh_token
    const existingUser = await this.authService.findOrCreateGoogleUser(user);

    // Si `refreshToken` es undefined en llamadas subsiguientes (ya que Google
    // solo lo envía una vez por defecto), asegúrate de no sobrescribir el existente.
    if (refreshToken && existingUser.isProfessional) { // Asume que solo profesionales necesitan calendar access
        await this.authService.saveRefreshTokenForProfessional(existingUser.id, refreshToken);
    }
    
    done(null, existingUser); // existingUser debe ser tu entidad de usuario/profesional de la BD
  }
}