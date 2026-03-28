import { Contacto } from "@archivos/contacto/models/contacto.model"
import { CondicionPago } from "@condicion-pago/models/condicion-pago"

export interface ClienteResponse {
  id_cia?: number | null
  tident?: string | null
  tidentNombre?: string | null
  codcli?: string | null
  razonc?: string | null
  dident?: string | null
  direc1?: string | null
  direc2?: string | null
  email?: string | null
  fax?: string | null
  telefono?: string | null
  repres?: string | null
  codtit?: number | null
  codtpe?: number | null
  codpag?: number | null
  codpagcom?: number | null
  codsec?: number | null
  descodpag?: string | null
  codven?: number | null
  desven?: string | null
  regret?: number | null
  tiporegret?: string | null
  limiteCredito?: number | null
  diasgracia?: number | null
  observ?: string | null
  exoimp?: string | null
  tipopersona?: string | null
  apellidopaterno?: string | null
  apeliidomaterno?: string | null
  nombres?: string | null
  sexo?: string | null
  fnacimiento?: string | null
  nrodni?: string | null
  activo?: boolean | string | null
  swacti?: string | null
  fecing?: string | null
  valident?: boolean | null
  ucreac?: string | null
  uactua?: string | null
  nomucreac?: string | null
  nomuactua?: string | null
  factua?: string | null
  fcreac?: string | null
  flimcre?: string | null
  obslimcre?: string | null
  clase_01?: string | null
  clase_22?: string | null
  clase_30?: string | null
  clase_32?: string | null
  clase_10_pais?: string | null
  clase_14_departamento?: string | null
  clase_15_provincia?: string | null
  clase_16_distrito?: string | null
  clase_35_zona?: string | null
  situacion?: string | null
  relacion?: string | null
  nombrescompletos?: string | null
  nombresayuda?: string | null
  titulolista?: string | null
  clases?: Clase[]
  direccionesenvio?: DireccionEnvio[]
  condicionespago?: CondicionPago[]
  contactos?: Contacto[]
  especificaciones?: any[]
  bancos?: Bancos[]
  ubigeo?: string | null
  coduser?: string | null
  credito?: number
  swmigra?: string
  compr010s?: any[]
}

export interface Bancos {
  id_cia?: number
  codcli?: string
  codban?: number
  desban?: string
  tipcta?: number
  descta?: string
  tipmon?: string
  cuenta?: string
}

export interface Clase {
  id_cia?: number | null
  clase?: number | null
  desclase?: string | null
  codigo?: string | null
  descodigo?: string | null
  obliga?: string | null
}

// export interface Contacto {
//   id_cia?: number
//   codcli?: string
//   codcont?: number
//   fcreac?: string
//   factua?: string
//   usuari?: string
//   activo?: boolean | string
//   dident?: string
//   nomcont?: string
//   telefono?: string
//   email?: string
//   correo?: string
//   cargo?: string
//   direccion?: string
//   hobby?: string
//   observacion?: string
//   clases?: ClaseContacto[]
//   recibeComprobanteElec?: boolean
// }

// export interface ClaseContacto {

//   id_cia?: number
//   codcli?: string
//   codcont?: number
//   clase?: number
//   codigo?: string
//   vreal?: number
//   vstrg?: string
//   vchar?: string
//   vdate?: string
//   vtime?: string
//   ventero?: number
//   codusercrea?: string
//   coduseractu?: string
//   fcreac?: string
//   factua?: string
//   usuari?: string
//   claseDesc?: string
//   codigoDesc?: string
//   desclase?: string
//   descodigo?: string

// }

export interface DireccionEnvio {
  id_cia?: number | null
  codcli?: string | null
  codenv?: number | null
  descri?: string | null
  direc1?: string | null
  direc2?: string | null
  telenv?: string | null
  faxenv?: string | null
  coddep?: string | null
  codprv?: string | null
  coddis?: string | null
  codzon?: string | null
  usuari?: string | null
  swacti?: string | null
  codcen?: string | null
  sunatAnexo?: string | null
  departamento?: string | null
  provincia?: string | null
  distrito?: string | null
  ubigeo?: string | null
  clases?: Clase[] | null
}