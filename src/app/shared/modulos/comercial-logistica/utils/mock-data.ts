import { DetalleDocumentosCab, MaterialesDetalle } from "@shared/models/comercial-logistica/models-comercial-logistica.model"

export const mockItems: DetalleDocumentosCab[] = [
  {
    positi: 1,
    tipinv: 2,
    codart: "",
    desart: "Clic para ingresar articulo..",
    codalm: 2,
    stock: 1,
    cantid: 1,
    preuni: 0,
    pordes1: 0,
    total: 0,
    tipcam: 0,
    costo: 0,
    descodadd01: ""
  }
]

export const mockMateriales: MaterialesDetalle[] = [
  {
    positi: 1,
    tipinv: 2,
    codart: "",
    desart: "Clic para ingresar articulo..",
    codalm: 1,
    stock: 0,
    cantid: 1,
    preuni: 0,
    pordes1: 0,
    descodadd01: "",
  }
]

export const createMockMaterial = (): MaterialesDetalle => ({
  positi: 0,
  tipinv: 2,
  codart: "",
  desart: "Clic para ingresar articulo..",
  codalm: 1,
  stock: 0,
  cantid: 1,
  preuni: 0,
  pordes1: 0,
  descodadd01: "",
  isMock: true
})
