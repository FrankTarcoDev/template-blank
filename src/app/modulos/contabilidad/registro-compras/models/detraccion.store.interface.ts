export interface IDetraccion {
    tdetrac?: string | number;
    clasTOperac?: string;
    clasBYS?: string;
    impdetrac?: number | string;
    fdetrac?: string;
    ddetrac?: string;

    // AUXILIAR
    provadq?: boolean;
    codpro?: string;
    tident?: string;
    razonc?: string;
    dident?: string;
    tipcomp?: string;
    destipcomp?: string;
    periodo?: string;
    importe?: number; // DEL REGISTRO DE COMPRAS
    moneda?:string; // DEL REGISTRO DE COMPRAS
    tipcam?:number;
}

export interface ClienteDetraccionData {
  tident?: string;
  dident?: string;
  razonc?: string;
  codpro?: string;
}

export interface UpdateDetraccionData {

  ddetrac?: string;
  docume?:number;
  fdetrac?:string;
  tipo?:number;


}