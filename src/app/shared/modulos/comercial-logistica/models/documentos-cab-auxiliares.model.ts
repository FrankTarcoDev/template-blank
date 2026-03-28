export interface DireccionEnvio {
  id_cia?: number
  numint?: number
  codenv?: number
  direc1?: string
  direc2?: string
}

export interface DocumentoRelacion {
  id_cia?: number
  numintre?: number
  seriesre?: string
  numdocre?: number
  femisire?: string
  tipdocre?: number
}

export interface OrdenCompra {
  id_cia?: number
  numint?: number
  fecha?: string
  numero?: string
  contacto?: string
}

export interface Clase {
  clase?: number
  codigo?: string
  descodigo?: string
  vreal?: number
  vstrg?: string
  vchar?: string
  vdate?: string
  vtime?: string
  ventero?: number
  vglosa?: string
}

export interface Anticipo {
  numint?: number
  tipdoc?: number
  serie?: string
  numdoc?: number
  moneda?: string
  incigv?: string
  importe?: number
}

export interface Cancelacion {
  efectivo?: number
  codMPagTarjeta?: number
  tarjeta?: number
  nroTarjeta?: string
  nroOP?: string
  vuelto?: number
  redondeo?: number
}

export interface DetalleCancelacion {
  item?: number
  codban?: string
  desban?: string
  cuenta?: string
  deposito?: string | number
  dh?: string
  impor01?: string | number
  impor02?: string | number
  mes?: string
  op?: string
  tcamb01?: number | string
  tcamb02?: number | string
  tipcam?: number | string
  tipdep?: number
  tipmon?: string
  amorti?: number
  swamorti?: boolean
  codigo?: string
  razon?: string
  tdocum?: string
  serie?: string
  numero?: string
  proyec?: number
}

export interface EtiquetaArticulo {
  ETIQUETA?: string
  SALDO?: number
  CODUNI?: string
  KANBAN?: string
  CODCLI?: string
  OPNUMDOC?: string
  OPRONUMDOC?: string
  OPTRAMO?: string
  SUCURSAL?: string
  FINGRESO?: string
  CODADD01?: string
  DESADD01?: string
  CODADD02?: string
  DESADD02?: string
  TIPINV?: number
  CODART?: string
  DESART?: string
  CONSTO?: number
  CODPRV?: string
  ANCHO?: number
  LARGO?: number
  NROCARRETE?: string
  LOTE?: string
  COMBINA?: string
  EMPALME?: string
  DISENO?: string
  ACABADO?: string
  CODALM?: number
  UBICA?: string
  SWACTI?: number
  CANTID_ORI?: number
  FVENCI?: string
  FMANUF?: string
  CHASIS?: string
  MOTOR?: string
  PRECIO?: Precio
}
export interface Precio{
   precio?: number
   desc01?: number
   desc02?: number
   desc03?: number
   desc04?: number
}

export interface ArticuloPorClases {
  glosaCotizacionDefecto?: string
  glosaFacturacionDefecto?: string
  glosaOrdpedidoDefecto?: string
  id_cia?: number
  tipinv?: number
  codart?: string
  descri?: string
  codmod?: string
  coduni?: string
  codbar?: string
  proart?: string
  consto?: number
  codprv?: string
  wglosa?: string
  faccon?: string
  modpre?: string
  codtit?: number
  codmon?: string
  precio?: number
  desc01?: number
  desc02?: number
  desc03?: number
  desc04?: number
  desmax?: number
  incigv?: string
  dprecio?: number
  ddesc01?: number
  ddesc02?: number
  ddesc03?: number
  ddesc04?: number
  dincigv?: string
  dporigv?: number
  dmargen?: number
  dotros?: number
  dflete?: number
  dcodmon?: string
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
  stock?: number
  codpro?: string
  profactua?: string
  situacion?: string
  cantid?: number
  codalm?: number
  orden?: number
  codoem?: string
  desart?: string
  simbolo?: string
  id_cias?: number
  companias?: string
  codalms?: string
  almacenes?: string
  stocks?: any
  totalstock?: number
  largo?: number
  piezas?: number
  fstock?: string
  codund?: string
}

export interface VentaArticuloCliente {
  tipdoc?: number
  numint?: number
  numite?: number
  codmot?: number
  femisi?: string
  numdoc?: number
  series?: string
  codcli?: string
  razonc?: string
  signo?: string
  incigv?: string
  tipinv?: number
  codart?: string
  desart?: string
  cantid?: number
  largo?: number
  codalm?: number
  pordes1?: number
  pordes2?: number
  pordes3?: number
  pordes4?: number
  preunisol?: number
  preunidol?: number
  pretotsol?: number
  pretotdol?: number
  desalm?: string
  ordcom?: string
  desdoc?: string
  dessit?: string
  codven?: number
  desven?: string
  desmot?: string
  codcpag?: number
  despag?: string
  lote?: string
  ancho?: number
  fvenci?: string
  nrocarrete?: string
}

export interface AnticipoResponse {
  dtipdoc?: string
  tipdoc?: number
  docume?: string
  numint?: number
  femisi?: string
  codcli?: string
  razonc?: string
  tipmon?: string
  simbolo?: string
  importe?: number
  saldo?: number
  serie?: string
  numdoc?: number
  incigv?: string
  aplicar?: number
}

export type CamposVisiblesComercial =
  | 'tipinv'
  | 'codalm'
  | 'codart'
  | 'etiqueta'
  | 'chasis'
  | 'motor'
  | 'stock'
  | 'cantid'
  | 'preuni'
  | 'pordes1'
  | 'pordes2'
  | 'pordes3'
  | 'pordes4'
  | 'largo'
  | 'piezas'
  | 'costo'
  | 'tipcam'
  | 'mondescue'
  | 'mondescueitem'

  export interface ComprobanteOrigen {
  tipdoc?: number
  series?: string
  numdoc?: number
  femisi?: string
  porigv?: number
  tipcam?: number
  numintref?: number
  numint?: number
}

export interface Letra {
  id_cia?: number
  identifier?: number
  numint?: number
  item?: number
  dias?: number
  fvenci?: string
  importe?: string
  dia ?: string
}
