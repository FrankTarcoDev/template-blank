import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request"
import { IContabilidad } from "@contabilidad/shared/models/contabilidad.store.interface"
import { cleanNumber } from "shared-tsi"

export function cleanRegistroItemMantenerAsiento(data:DetalleMantenerAsiento[], dataContable: IContabilidad) {
    const { cuenta, descuenta, ccosto, desccosto, subcco, dessubcco, proyec, desproyec, ctaalternativa, desctaalt } = dataContable
    return data.map(item => {
      const impor01 = cleanNumber(item.impor01) 
      const impor02 = cleanNumber(item.impor02) 
      const importe = cleanNumber(item.importe)
      const tcambio = cleanNumber(item.tcambio)
      const tcambio01 = cleanNumber(item.tcambio01)
      const tcambio02 = cleanNumber(item.tcambio02)
      const debe01 = item.dh == 'D' ? impor01 : 0
      const debe02 = item.dh == 'D' ? impor02 : 0
      const haber01 = item.dh == 'H' ? impor01 : 0
      const haber02 = item.dh == 'H' ? impor02 : 0

      return ({...item, 
      impor01, 
      impor02, 
      importe,
      debe01,
      debe02,
      haber01,
      haber02, 
      tcambio,
      tcambio01,
      tcambio02,
      cuenta,
      descuenta,
      ccosto,
      desccosto,
      subcco,
      dessubcco,
      proyec,
      desproyec,
      ctaalternativa,
      desctaalternativa: desctaalt
    })
    })
  }
