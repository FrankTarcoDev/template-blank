import { ClaseContacto } from "./contacto-clase.model"

export interface Contacto {
  id_cia?: number
  codcli?: string
  codcont?: number
  fcreac?: string
  factua?: string
  usuari?: string
  activo?: boolean | string
  dident?: string
  nomcont?: string
  telefono?: string
  email?: string
  correo?: string
  cargo?: string
  direccion?: string
  hobby?: string
  observacion?: string
  clases?: ClaseContacto[]
  recibeComprobanteElec?: boolean
}

