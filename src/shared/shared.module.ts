import { Module } from '@nestjs/common';
import { SharedService } from './shared.service';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';


@Module({
  imports: [ConfigModule, 
    JwtModule.registerAsync({
    imports: [ConfigModule],
    useFactory: async (configService: ConfigService) => {
      return {
        secret: configService.get<string>('JWT_SECRET') || 'mysecretkey',
        signOptions: { expiresIn: '1h' },
        
        
      };  
  },
    inject: [ConfigService],
  })],
  providers: [SharedService, ConfigService, JwtService],
  exports: [SharedService, JwtService]
})
export class SharedModule {}
