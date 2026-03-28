
export class Recursos {
  almacenes?: Almacenes[]
  areas?: any[]
  documentoTipos?: any[]
  monedas?: Monedas[]
  motivos?: Motivos[]
  series?: Series[]
  transportistas?: Transportista[]
  usos?: any[]
  vehiculos?: any[]
  vendedores?: Vendedor[]
}

export class Series {
  id_cia?: any;
  codigo?: number;
  series?: string;
  tipinv?: number;
  codalm?: number;
  codsuc?: number;
  libro?: any;
  cuenta?: any;
  docid?: number;
  docdef?: boolean;
  descri?: string;
  correl?: number;
  nomser?: any;
  swcorr?: string;
  usuari?: any;
  fcreac?: any;
  factua?: any;
  activo?: any;
  lpt?: number;
  compago?: any;
  kardex?: string;
  canitem?: any;
  filart?: any;
  visachkcred?: string;
  despoblapro?: string;
  actcorr?: number;
  docelec?: boolean;
  tipimp?: any;
  sucursal?: any;
  glosa?: {
    id_cia?: any;
    codigo?: any;
    series?: any;
    observ?: string;
    swformat?: string;
  };
  clases?: any[];
  serieDefaultComercial?: boolean;
  serieDefaultVenta?: boolean;
}

export class Motivos {
  id_cia?: any;
  tipdoc?: number;
  tipdocDesc?: any;
  id?: string;
  codmot?: number;
  desmot?: string;
  abrevi?: string;
  costea?: string;
  cospro?: string;
  gening?: string;
  gensal?: string;
  reqpre?: string;
  fcreac?: any;
  factua?: any;
  usuari?: any;
  activo?: any;
  swacti?: any;
  tipcli?: string;
  docayuda?: number;
  filtrodocu?: any;
  observ?: any;
  ucreac?: any;
  uactua?: any;
  clase01Moneda?: string;
  clase10incigv?: string;
  clase21NoAfectoIGV?: any;
  clase25Anticipo?: any;
  clase06AlmDestino?: any;
  clase18DocPadreOrdenPedido?: any;
  clase44TransGratuita?: any;
  clase52TipoTraslado?: any;
  clase26AplicaAnticipoRel?: any;
  clase53GeneraPercepcion?: any;
  clase61PermiteAdicionarDetalle?: any;
  clase62RecargaConsumo?: any;
  clases?: any[];
}

export class Monedas {
  id_cia?: any;
  codmon?: string;
  desmon?: string;
  abrevi?: string;
  simbolo?: string;
  nacional?: number;
  cdifdeb?: string;
  cdifhab?: string;
  codsunat?: string;
  fcreac?: any;
  factua?: any;
  usuari?: any;
  activo?: boolean;
  tcdesde?: number;
  tchasta?: number;
}

export class Vendedor {
  id_cia?: any;
  codven?: number;
  descven?: string;
  cargo?: any;
  email?: any;
  celular?: any;
  telefono?: any;
  comisi?: number;
  abrevi?: any;
  fcreac?: any;
  factua?: any;
  usuari?: any;
  activo?: boolean;
  firma?: any;
  formfirma?: any;
  metas?: any;
}

export class Transportista {
  id_cia?: any;
  codtra?: number;
  razonc?: string;
  descri?: string;
  domici?: string;
  ruc?: string;
  puntopartida?: any;
  puntollegada?: any;
  placa?: any;
  telefono?: any;
  licencia?: any;
  certificado?: any;
  fcreac?: any;
  factua?: any;
  usuari?: any;
  activo?: boolean;
  modificaendoc?: boolean;
  chofer?: any;
  chofer_apell?: any;
  chofer_tident?: any;
  chofer_dident?: any;
  email?: any;
  observ?: any;
  modalidad?: number;
  defaul?: string;
}

export class Cobradores {
  id_cia?: number;
  codcob?: number;
  nomcob?: string;
  porcom?: number;
  dni?: any;
  activo?: any;
  swacti?: string;
  usuari?: any;
  fcreac?: string;
  factua?: string; 
  cuentacon?: string;
}


export class Almacenes {
  id_cia?: number;
  tipinv?: number;
  codalm?: number;
  codsuc?: number;
  sucursal?: any;
  descri?: string;
  abrevi?: string;
  fcreac?: any;
  factua?: any;
  usuari?: any;
  activo?: any;
  swterc?: any;
  ubigeo?: string;
  direcc?: any;
  consigna?: any;
  clases?: any[];
  ubicaciones?: any[];
}

export class Direcciones {
  id_cia?: number | null;
  codcli?: string;
  codenv?: number;
  descri?: string;
  direc1?: string;
  direc2?: string;
  telenv?: string;
  faxenv?: string;
  coddep?: string;
  codprv?: string;
  coddis?: string;
  codzon?: number;
  usuari?: string;
  swacti?: string;
  codcen?: string;
  sunatAnexo?: string;
  departamento?: string;
  provincia?: string;
  distrito?: string;
  ubigeo?: string;
  clases?: any;
}

export interface Vehiculo {
  id_cia?: number;
  codveh?: number;
  descri?: string;
  tipo?: string;
  marca?: string;
  placa?: string;
  certif?: string;
  observ?: string;
  activo?: any;
  swtransp?: any;
  modelo?: any;
  color?: any;
  chasis?: any;
}

export interface ClaseCabecera {
  id_cia?: any;
  clase?: number;
  descri?: string;
  vreal?: boolean;
  vstrg?: boolean;
  vchar?: boolean;
  vdate?: boolean;
  vtime?: boolean;
  ventero?: boolean;
  vglosa?: boolean;
  obligatorio?: boolean;
  vcodigo?: boolean;
  editable?: boolean;
  imprime?: boolean;
  codigos?: any[];
  value?: string;
}


export class TipoDocumento {
  id_cia?: number;
  tipdoc?: number;
  situac?: string;
  situacDesc?: string;
  permis?: string;
  alias?: string;
  activo?: boolean;
  usuari?: string;
  fcreac?: string;
  factua?: string;
  indice?: number;
}

export class TBanco {
  id_cia?: number;
  codban?: string;
  descri?: string;
  sector?: string | null;
  moneda?: string;
  direcc?: string | null;
  clibro?: string | null;
  cuenta?: string | null;
  codsunat?: string;
  situac?: string | null;
  usuari?: string;
  fcreac?: string;
  factua?: string;
  cuentacon?: string;
  cuentaret?: string;
  secuencia?: number;
  cuentacta?: string;
  cuentacar?: string;
  cuentacprot?: string | null;
  cuentacob?: string;
  cuentades?: string;
  cuentagar?: string;
  cuentaord01?: string;
  cuentaord02?: string;
  cuentaenvios?: string;
  filtro?: string;
  swacti?: string;
  abrevi?: string | null;
  clases?: string | null;
}
