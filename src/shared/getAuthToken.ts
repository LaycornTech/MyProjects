import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { PlatformRequest } from "src/lib/types";



export const GetAuthToken = createParamDecorator((data: unknown, ctx: ExecutionContext)=>{
    const req = ctx.switchToHttp().getRequest() as PlatformRequest

    if (data){ // data means "body" params
        const authpayload = data as string;
        return req.auth ? req.auth[authpayload] : req.auth
    }
    return req.auth
})