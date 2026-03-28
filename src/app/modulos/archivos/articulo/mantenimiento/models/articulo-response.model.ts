export class ArticuloResponse {
  id_cia?: number
  tipinv?: number
  codart?: string
  descri?: string
  codmod?: number
  coduni?: string
  codbar?: string
  proart?: string
  consto?: number
  codprv?: string
  wglosa?: string
  faccon?: number
  codoem?: string
  codcla1?: string
  descla1?: string
  codcla2?: string
  descla2?: string
  codcla3?: string
  descla3?: string
  codcla4?: string
  descla4?: string
  codcla5?: string
  descla5?: string
  codcla6?: string
  descla6?: string
  codcla9?: string
  descla9?: string
  codcla60?: string
  descla60?: string
  codund?: string
}

export class TreferenceResponse {
  id_cia?: number
  tipinv?: number
  clase?: number
  swacti?: string
  situac?: string
  orden?: number
  desclase?: string
  descodigo?: string
  codigo?: string | number
}

export class FactoresTipoResponse {
  id_cia?: any
  tipo?: number
  codfac?: string
  nomfac?: string
  vreal?: number
  vstrg?: any
  vdate?: any
  vtime?: any
  ventero?: number
  cuenta?: string
  dh?: any
  situac?: any
  usuari?: any
  fcreac?: any
  factua?: any
  uactua?: any
}