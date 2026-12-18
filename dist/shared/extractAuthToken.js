"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtractTokenMiddleware = void 0;
const common_1 = require("@nestjs/common");
const shared_service_1 = require("./shared.service");
let ExtractTokenMiddleware = class ExtractTokenMiddleware {
    constructor(sharedservice) {
        this.sharedservice = sharedservice;
    }
    async use(req, _, next) {
        try {
            const authTokenString = req.headers['authorization'] || "";
            if (authTokenString.length > 0) {
                const extractedToken = authTokenString.split(' ')[1];
                if (extractedToken !== undefined) {
                    const authpayload = await this.sharedservice.verifyJwt(extractedToken);
                    if (authpayload) {
                        if ('user' in authpayload && 'id' in authpayload.user) {
                            req.auth = authpayload;
                        }
                        else {
                            throw new Error("AuthToken Malfunction");
                        }
                    }
                }
            }
            next();
        }
        catch (error) {
            throw new common_1.HttpException("Request Error", common_1.HttpStatus.FORBIDDEN);
        }
    }
};
exports.ExtractTokenMiddleware = ExtractTokenMiddleware;
exports.ExtractTokenMiddleware = ExtractTokenMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [shared_service_1.SharedService])
], ExtractTokenMiddleware);
//# sourceMappingURL=extractAuthToken.js.map