import { DireccionEnvio, OrdenCompra, ReferenciaContable } from "../../../../shared/models/detalle-documento/documento-response.model"
import { Clase } from "@cliente/mantenimiento/models/cliente-response.model"
import { Anticipo, Cancelacion, ComprobanteOrigen, DetalleCancelacion, DocumentoRelacion } from "./documentos-cab-auxiliares.model"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"
import { TransportistaModal } from "@shared/modals/comercial-logistica/features/md-add-edit-transportista/models/transportista-modal"

export class DocumentosCab {
  id_cia?: number
  numint?: number
  serie?: string
  series?: string
  numero?: number
  numdoc?: number
  serieReplicado?: string
  numdocReplicado?: number
  codcli?: string
  codprv?: string
  tident?: string
  dident?: string
  razonsocial?: string
  razonc?: string
  direccion?: string
  femisi?: string
  fentreg?: string
  horapactada?: string
  codigoContacto?: number
  codcont?: number
  contacto?: string
  contactoEmail?: string
  plazoEntrega?: string
  plaent?: string
  valide?: string
  validez?: string
  marcas?: string
  lugemi?: number
  situac?: string
  situacNombre?: string
  id?: string
  codmot?: number
  incigv?: boolean
  porigv?: string | number
  codven?: number
  vendedor?: string
  codsuc?: number
  sucursal?: string
  moneda?: string
  optipinv?: number
  fecter?: string
  tipcam?: string | number
  codcpag?: number
  condicionpago?: string
  coduser?: string
  usuario?: string
  observacion?: string
  observ?: string
  obscab?: string
  comentario?: string
  presen?: string
  referencia?: string
  numped?: string
  importeBruto?: number
  importe?: number
  codigotransportista?: number
  codigotransportista1?: number
  codigotransportista2?: number
  codtra?: number
  codtec?: number
  direccionEnvio?: DireccionEnvio
  ordenCompra?: OrdenCompra
  diasLetras?: any[]
  detalle?: DetalleDocumentosCab[]
  detallePendiente?: DetalleDocumentosCab[]
  clases?: Clase[]
  acuenta?: number
  anticipos?: Anticipo[]
  comisi?: number
  cancelacion?: Cancelacion
  documentorelacion?: DocumentoRelacion[]
  relacions?: DocumentoRelacion[]
  detalleCancelacion?: DetalleCancelacion[]
  fecIngreso?: string
  factura?: string
  facpro?: string
  fecFactura?: string
  ffacpro?: string
  ordCompra?: string
  fecOrdCompra?: string
  gremision?: string
  guipro?: string
  fecGremision?: string
  fguipro?: string
  codigo?: string
  codcob?: number
  descob?: string
  direc?: string
  codenv?: number
  tipdoc?: number
  tcambio?: string | number
  preven?: number
  opnumdoc?: number
  direccpuntopartida?: string
  ubigeopuntopartida?: string
  almacenDestino?: number
  codalm?: number
  almdes?: number
  codigopuntopartida?: number
  transportista?: TransportistaModal
  fordcom?: string
  codigovehiculo?: number
  area?: number
  codarea?: number
  destin?: number
  referenciaContable?: ReferenciaContable
  proyec?: string
  glossext?: string
  flete?: number | null
  gasadu?: number | null
  seguro?: number | null
  swtrans?: number | null
  prevenRedondeo?: number | null
  comprobanteOrigen?: ComprobanteOrigen | null
  numdue?: string
  direccionLugarEntrega?: string
  ubigeoLugarEntrega?: string
  detalleBase64?: any
  periodo?: number
  isProveedor?: boolean
}
