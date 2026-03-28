import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { IContabilidad } from "@contabilidad/shared/models/contabilidad.store.interface";

export function mapToIContabilidad(data:DetalleMantenerAsiento):IContabilidad {
    return {
      cuenta: data.cuenta,
      descuenta: data.descuenta,
      ccosto: data.ccosto,
      desccosto: data.desccosto,
      subcco: data.subcco,
      dessubcco: data.dessubcco,
      proyec: data.proyec,
      desproyec: data.desproyec,
      ctaalternativa: data.ctaalternativa,
      desctaalt: data.desctaalternativa
    }
  }