export interface ConsultaContabilidad{
    situac?:string;
    codcli?:string;
    libro?:string;
    periodo?:number;
    mes?:number;
    asiento?:number;
    fdesde?:string;
    fhasta?:string;
    swsire?:string;
    swcaja?:boolean;
    area?:number;
    enableNuevo?:boolean
    swCancelados?:string
    limit?:number;
    offset?:number;
}