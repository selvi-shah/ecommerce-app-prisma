//message, status code, error codes, error

export class HttpException extends Error{
    message!: string;
    errorCode: any;
    statusCode!: number;
    errors: any;

    constructor(message:string, errorCode:any, statusCode:number, errors:any){
        super(message)
        this.message = message
        this.errorCode = errorCode
        this.statusCode = statusCode
        this.errors = errors
    }
}

export enum ErrorCodes {
    USER_NOT_FOUND = 404,
    USER_ALREADY_EXISTS = 409,
    INCORRECT_PASSWORD = 401,
}