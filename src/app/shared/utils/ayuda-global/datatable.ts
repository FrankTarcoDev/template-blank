import { TableData } from "ng-components-tsi"


export const datatableCliente = [
    { name: 'Codigo', prop: 'codcli', width: 50 },
    { name: 'Razón social', prop: 'razonc', width: 30 },
    { name: 'Nombres', prop: 'nombresCompletos', width: 50 },
    { name: 'Documento', prop: 'tidentNombre', width: 40 },
    { name: 'Activo', prop: 'clase_01', width: 40, type: 'check' }
]

export const datatableProveedor = [
    { name: 'Codigo', prop: 'codpro', width: 50 },
    { name: 'Razón social', prop: 'razonc', width: 30 }
]

export const datatabletransportista = [
    { name: 'Codigo', prop: 'codtra', width: 50 },
    { name: 'Razón social', prop: 'razonc', width: 30 },
    { name: 'RUC', prop: 'ruc', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 40 },
    { name: 'Domicilio', prop: 'domici', width: 40 }
]

export const datatableVehiculo = [
    { name: 'Codigo', prop: 'codveh', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatablePersonal = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatabledirecciones = [
    { name: 'Codigo', prop: 'codenv', width: 50 },
    { name: 'Sede', prop: 'descri', width: 30 },
    { name: 'Dirección', prop: 'direc1', width: 50 },
    { name: 'Ubigeo', prop: 'ubigeo', width: 40 }
]

export const datatableArticulos = [
    { name: 'Codigo', prop: 'codart', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 },
    { name: 'Unidad medida', prop: 'coduni', width: 50 }
]

export const datatableEtiquetas = [
    { name: 'Etiqueta', prop: 'ETIQUETA', width: 50 },
    { name: 'Ord. Prod', prop: 'OPNUMDOC', width: 30 },
    { name: 'Lote', prop: 'LOTE', width: 50 },
    { name: 'Dioptria', prop: 'ANCHO', width: 50, type: 'decimal', pipe: '1.3-3' },
    { name: 'Serie', prop: 'NROCARRETE', width: 40 },
    { name: 'Metros', prop: 'LARGO', width: 40, type: 'decimal' },
    { name: 'Unidad', prop: 'CODUNI', width: 40 },
    { name: 'Cant.Origen', prop: 'CANTID_ORI', width: 40 },
    { name: 'F. Ingreso', prop: 'FINGRESO', width: 40, type: 'fecha' },
    { name: 'F. Vencimiento', prop: 'FVENCI', width: 40, type: 'fecha' },
    { name: 'Saldo', prop: 'SALDO', width: 40, type: 'decimal' }
]

export const datatableAdjunto: TableData[] = [
    { caption: 'Item', fieldname: 'id', swmobile: true },
    { caption: 'Formato', fieldname: 'formato', swmobile: true },
    { caption: 'Nombre', fieldname: 'nombre', swmobile: true },
    { caption: 'Usuario', fieldname: 'ucreac' },
    { caption: 'Fecha Creación', fieldname: 'fcreac' }
]

export const datatablePCuentas = [
    { name: 'Cuenta', prop: 'cuenta', width: 50 },
    { name: 'Nombre', prop: 'nombre', width: 50 }
]
export const datatableCobradores = [
    { name: 'Código', prop: 'codcob', width: 50 },
    { name: 'Nombres', prop: 'nomcob', width: 50 }
]

export const datatableTproyectos = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableCentroCostos = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableSubCentroCostos = [
    { name: 'Codigo', prop: 'codcli', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableCuentasAlternativas = [
    { name: 'Cuenta', prop: 'cuenta', width: 50 },
    { name: 'Descripción', prop: 'descodigo', width: 30 }
]
export const datatableTiposAfectacion = [
    { name: 'Codigo', prop: 'tipafec', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableCodigosClase = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descodigo', width: 30 }
]

export const datatableUnidadNegocio = [
    { name: 'Codigo', prop: 'coduni', width: 50 },
    { name: 'Tipo', prop: 'tipo', width: 30 },
    { name: 'Subtipo', prop: 'subtipo', width: 30 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableFlujoCaja = [
    { name: 'Codigo', prop: 'codflu', width: 50 },
    { name: 'Tipo', prop: 'tipo', width: 30 },
    { name: 'Subtipo', prop: 'subtipo', width: 30 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableGenerico = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableAlmacen = [
    { name: 'Codigo', prop: 'codalm', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableMoneda = [
    { name: 'Codigo', prop: 'codmon', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableVendedor = [
    { name: 'Codigo', prop: 'codven', width: 50 },
    { name: 'Descripción', prop: 'descven', width: 30 }
]

export const datatableSucursal = [
    { name: 'Codigo', prop: 'codsuc', width: 50 },
    { name: 'Descripción', prop: 'sucursal', width: 30 }
]

export const datatableLugarEmision = [
    { name: 'Codigo', prop: 'codemi', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableTipoInventario =[
    { name: 'Codigo', prop: 'tipinv', width: 50 },
    { name: 'Descripción', prop: 'dtipinv', width: 30 }
]
export const datatableUnidadMedida = [
    { name: 'Codigo', prop: 'coduni', width: 50 },
    { name: 'Descripción', prop: 'desuni', width: 30 }
]

export const datatableTituloLista = [
     { name: 'Codigo', prop: 'codtit', width: 50 },
    { name: 'Descripción', prop: 'titulo', width: 30 }
]

export const datatableCondicionPagoCliente = [
    { name: 'Codigo', prop: 'codpag', width: 50 },
    { name: 'Descripción', prop: 'despag', width: 30 }
]
export const datatableTiposCliente = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableClasesMercaderia = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]
export const datatableEntidadesFinancieras = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableTipoCuentasEntidadFinanciera = [
    { name: 'Codigo', prop: 'codigo', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableDocumentosCobranza = [
    { name: 'Codigo', prop: 'tipdoc', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableTiposDocumentos = [
    { name: 'Codigo', prop: 'tipdoc', width: 50 },
    { name: 'Descripción', prop: 'descri', width: 30 }
]

export const datatableContactos = [
    { name: 'Codigo', prop: 'codcont', width: 50 },
    { name: 'Nombre', prop: 'nomcont', width: 30 },
    { name: 'Email', prop: 'email', width: 50 }
]

