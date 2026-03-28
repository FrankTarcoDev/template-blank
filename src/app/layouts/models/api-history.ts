export interface ApiHistory {
    id?:string;
    descri:string;
    url:string;
    method:string,
    status: number;
    duration:number;
    ok:boolean;
    body?:any;
    responseBody?:any;
    error?:any;
    queryParams?: Record<string, any>;
}