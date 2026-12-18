import { NestMiddleware } from "@nestjs/common";
import { SharedService } from "./shared.service";
import { PlatformRequest } from "src/lib/types";
export declare class ExtractTokenMiddleware implements NestMiddleware {
    private sharedservice;
    constructor(sharedservice: SharedService);
    use(req: PlatformRequest, _: Response, next: (error?: any) => void): Promise<void>;
}
