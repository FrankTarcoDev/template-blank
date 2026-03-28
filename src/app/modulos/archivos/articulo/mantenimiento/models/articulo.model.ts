export class Articulo {
  tipinv?: number
  codart?: string
  descri?: string
  codmar?: number
  codubi?: number
  codprc?: number
  codmod?: number
  codobs?: number
  coduni?: string
  codlin?: number
  codfam?: number
  codbar?: string
  consto?: number
  codprv?: string
  nompro?: string
  agrupa?: string
  agrupaBool?: boolean
  fmatri?: string
  wglosa?: string
  faccon?: string
  tusoesp?: number
  tusoing?: number
  diacmm?: number
  conesp?: number
  conespBool?: boolean
  codope?: number
  proart?: string
  codoem?: string
  clases?: ClasesArticulo[]
  depreciaciones?: DepreciacionArticulo[]
  especificaciones?: EspecificacionArticulo[]
  imagenes?: any[]
  disabledProveedor?: boolean
  detraccion?: Detraccion
  claseAlternativos?: ClasesAlternativos[]
  codigosean?: CodigosEAN[]
  mantenerDocumento?: boolean
}

export interface ClasesArticulo {
  id_cia?: number
  clase?: number
  desclase?: string
  codigo?: string
  descodigo?: string
  obliga?: string
}

export interface DepreciacionArticulo {
  id_cia?: number
  locali?: number
  id?: string
  tipdoc?: number
  numint?: number
  numite?: number
  periodo?: number
  mes?: number
  codmot?: number
  femisi?: string
  tipinv?: number
  codart?: string
  cantid?: number
  costot01?: number
  costot02?: number
  situac?: string
  fcreac?: string
  factua?: string
  usuari?: string
  swacti?: string
  tipcam?: number
  acumu01?: number
  acumu02?: number
  mejora01?: number
  mejora02?: number
}

export interface EspecificacionArticulo {
  id_cia?: number
  tipinv?: number
  codart?: string
  codesp?: number
  descri?: string
  vreal?: number
  vstrg?: string
  vchar?: string
  vdate?: string
  vtime?: string
  ventero?: number
}

export interface Detraccion {
  id_cia?: number
  tipinv?: number
  codart?: number
  tasdet?: string
  tipbys?: string
  tipope?: string
}

export interface ClasesAlternativos {
  id_cia?: number
  clase?: number
  desclase?: string
  codigo?: string
  descodigo?: string
  vchar?: string
  vdate?: string
  ventero?: number
  vreal?: number
  vstrg?: string
  vtime?: string
  incarea?: string
  incvolumen?: string
}

export interface CodigosEAN {
  id_cia?: number
  item?: number
  ean?: string
  tipinv?: number
  dtipinv?: string
  codart?: string
  desart?: string
}

export interface GlosaArticulo {
  tipo?: number
  tipinv?: number
  codart?: string
  observ?: string
  swdefaul?: string
  swdefaulBool?: boolean
}

export interface EspecificacionConfig {
  id_cia?: number
  codigo?: number
  descri?: string
  vreal?: boolean
  vstrg?: boolean
  vchar?: boolean
  vdate?: boolean
  vtime?: boolean
  ventero?: boolean
}
