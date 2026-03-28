import { OrdenCompraResponse } from "modulos/logistica/orden-compra/models/orden-compra-response.model";
import { DocumentoRegistroCompras } from "../models/registro-compras-request";

export function mapOrdenCompraToRegistroCompras(data:OrdenCompraResponse):DocumentoRegistroCompras{
    const {codcli, razonsocial, moneda, porigv, numint, importe, serie, numero} = data

    return {
        codpro: codcli,
        razon: razonsocial,
        disabledProveedor: !!codcli,
        tdocum:'01',
        moneda,
        factor: porigv,
        importe,
        numintref: numint,
        ocomser: serie,
        ocomnum: numero
    }


}