import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
export declare class SharedService {
    private config;
    private jwtservice;
    constructor(config: ConfigService, jwtservice: JwtService);
    verifyJwt(token: string): Promise<Record<string, unknown>>;
}
