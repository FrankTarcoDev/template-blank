export interface ValidaSireResponse {
    success?: boolean;
    message?: string;
    data?: {
        estadoCp?: string;
        estadoRuc?: string;
        condDomiRuc?: string;
        observaciones?: string[];
    };
}