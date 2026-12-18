"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAuthToken = void 0;
const common_1 = require("@nestjs/common");
exports.GetAuthToken = (0, common_1.createParamDecorator)((data, ctx) => {
    const req = ctx.switchToHttp().getRequest();
    if (data) {
        const authpayload = data;
        return req.auth ? req.auth[authpayload] : req.auth;
    }
    return req.auth;
});
//# sourceMappingURL=getAuthToken.js.map