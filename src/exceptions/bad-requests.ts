import { HttpException } from "./root";

export class BadRequestException extends HttpException {
    constructor(message:string, errorCode:any, statusCode:number, errors:any)
}
