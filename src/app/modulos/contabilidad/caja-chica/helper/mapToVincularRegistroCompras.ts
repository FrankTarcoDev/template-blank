import { CajaChicaVinculaCompraRequest } from "../models/caja-chica-vincula-compra-request"

export const mapToVincularRegistroCompras = (tipo:number, docume:number, tipcaja:number, doccaja:number):CajaChicaVinculaCompraRequest => {
    return { tipcaja, doccaja, tipo, docume  }
  }