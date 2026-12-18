export interface PlatformRequest extends Request {
    auth: AuthenticationId;
}
export interface AuthenticationId {
    user: {
        id: number;
    };
}
