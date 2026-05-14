export interface MessageResponse {
    message: string;
}

export interface ResponseData<T extends Record<string, any>> extends MessageResponse{
    data: T;
}