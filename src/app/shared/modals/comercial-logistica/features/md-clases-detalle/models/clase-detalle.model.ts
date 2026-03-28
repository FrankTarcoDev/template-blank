export interface ClaseDetalleResponse {
  id_cia?: number;
  tipdoc?: number;
  dtipdoc?: string;
  clase?: number;
  desclase?: string;
  vreal?: string;
  vstrg?: string;
  vchar?: string;
  vdate?: string;
  vtime?: string;
  ventero?: string;
  swacti?: string;
  obliga?: string;
  swcodigo?: string;
  ucreac?: string;
  uactua?: string | null;
  fcreac?: string;
  factua?: string;
}

export interface ClaseDetalle {
    id_cia         :  number,
    numint         :  number,
    numite         :  number,
    clase          :  number,
    desclase       :  string,
    codigo         :  string,
    vreal          :  number,
    vstrg          :  string,
    vchar          :  string,
    vdate          :  string,
    vtime          :  string,
    ventero        :  number,
    coderusercrea  :  string
    coderuseractu  :  string
    fcreac         ?: string,
    factua         ?: string,
    observ         :  string,
    tipo           :  string, //extra
    valor          :  string, //extra
    obliga         ?: string //extra
    disabledCodigo ?: boolean //extra
}

export interface CodigoClase{
  id_cia?: number;
  tipdoc?: number;
  dtipdoc?: string;
  clase?: number;
  desclase?: string;
  codigo?: string;
  descodigo?: string;
  abrevi?: string;
  swacti?: string;
  swdefault?: string | null;
  ucreac?: string | null;
  uactua?: string | null;
  fcreac?: string;
  factua?: string | null;
}