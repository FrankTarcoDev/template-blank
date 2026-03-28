export class LibroContable {
  id_cia?: number
  codlib?: string
  descri?: string
  moneda01?: string
  moneda02?: string
  destino?: number
  abrevi?: string
  usuari?: string
  swacti?: string
  fcreac?: string
  factua?: string
  filtro?: string
  motivo?: number
  clases?: ClaseLibroContable[]
  desmot?: string
}

export class ClaseLibroContable {
  id_cia?: number
  codlib?: string
  clase?: number
  nombre?: string
  vreal?: number
  vstrg?: string
  vchar?: string
  vdate?: string
  vtime?: string
  ventero?: number
  fcreac?: string
  factua?: string
}