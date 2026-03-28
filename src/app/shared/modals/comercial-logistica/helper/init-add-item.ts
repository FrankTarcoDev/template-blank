import { ArticuloDataSender } from "../models/datasender"

export const initAgregarArticulo: ArticuloDataSender = {
    canti: 1,
    costo: 0,
    tipcamart: 0,
    codtit: 1,
    desmax: 0,
    precioBase: 0,
    codpro: null
}

export const initErroresInput = {
    articulo: false,
    cantidad: false,
    precio: false,
    almacen: false
}

export const initViewInputs = {
    'tipinv': true,
    'codalm': true,
    'codart': true,
    'etiqueta': false,
    'chasis': false,
    'motor': false,
    'stock': true,
    'cantid': true,
    'preuni': true,
    'pordes1': false,
    'pordes2': false,
    'pordes3': false,
    'pordes4': false,
    'largo': false,
    'piezas': false,
    'costo': false,
    'tipcam': false,
    'mondescue': false,
    'mondescueitem': false
}  