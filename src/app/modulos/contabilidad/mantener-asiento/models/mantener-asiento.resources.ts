import { FlujoCaja } from "@configuracion/flujo-caja/models/flujo-caja.model";
import { TBancos } from "@configuracion/tbancos/models/tbancos";
import { UnidadNegocio } from "@configuracion/unidad-negocio/models/unidad-negocio.model";

export class MantenerAsientoResources {

    bancos?:TBancos[]
    flujos?:FlujoCaja[]
    unidades?:UnidadNegocio[]

}