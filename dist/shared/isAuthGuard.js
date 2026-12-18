"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsAuthGuard = void 0;
class IsAuthGuard {
    constructor() { }
    canActivate(context) {
        return this.checkUserAccess(context);
    }
    checkUserAccess(context) {
        const userData = this.getUserAccess(context);
        const isAuthenticated = !!userData && !!userData.user.id;
        return isAuthenticated;
    }
    getUserAccess(context) {
        const req = context.switchToHttp().getRequest();
        const authpayload = req.auth;
        return authpayload;
    }
}
exports.IsAuthGuard = IsAuthGuard;
//# sourceMappingURL=isAuthGuard.js.map