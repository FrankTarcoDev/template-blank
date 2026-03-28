export interface UbigeoResponse {
    accion?:number;
    departamento: { codigo: string; descri:  string; };
    provincia: { codigo: string; descri:  string; };
    distrito: { codigo: string; descri:  string; };
    direccion?: string;
}