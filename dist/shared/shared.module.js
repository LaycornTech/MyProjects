"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedModule = void 0;
const common_1 = require("@nestjs/common");
const shared_service_1 = require("./shared.service");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
let SharedModule = class SharedModule {
};
exports.SharedModule = SharedModule;
exports.SharedModule = SharedModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule,
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => {
                    return {
                        secret: configService.get('JWT_SECRET') || 'mysecretkey',
                        signOptions: { expiresIn: '1h' },
                    };
                },
                inject: [config_1.ConfigService],
            })],
        providers: [shared_service_1.SharedService, config_1.ConfigService, jwt_1.JwtService],
        exports: [shared_service_1.SharedService, jwt_1.JwtService]
    })
], SharedModule);
//# sourceMappingURL=shared.module.js.map