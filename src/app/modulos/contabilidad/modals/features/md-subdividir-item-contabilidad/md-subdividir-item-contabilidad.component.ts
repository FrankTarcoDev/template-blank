import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { MdGenericoComponent, InputComponent, DobleInputComponent, TableData, FormateadorService, AlertErrorService } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { SesionService } from 'core-tsi';
import { cleanNumber, dhList, FACTORES, formatDecimal, formatFloat, sumarValores } from 'shared-tsi';
import { GASTOS_VINCULADOS } from '@contabilidad/shared/utils/constantes';
import { TProyectosService } from '@contabilidad/configuracion/proyectos/data-access/tproyectos.service';
import { CentroCostoService } from '@contabilidad/configuracion/centro-costo/data-access/centro-costo.service';
import { PlanCuentasRecursosService } from '@archivos/plan-cuentas/data-access/plan-cuentas-recursos.service';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { tsiResource } from '@shared/utils/general/utils-mover-update';
import { ContabilidadRegComprasStore } from '@contabilidad/registro-compras/features/register-registro-compras/store/contabilidad-reg-compras.store';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { mapToIContabilidad } from '@contabilidad/modals/helper/mapToIContabilidad';
import { datatableSubdividirItemContabilidad } from '@contabilidad/modals/utils/datatable-subdividir';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { FormsModule } from '@angular/forms';
import { UiRowRegistroComprasSireComponent } from "@contabilidad/registro-compras/ui/ui-row-registro-compras-sire/ui-row-registro-compras-sire.component";
import { ClienteResponse, DireccionEnvio } from '@archivos/cliente/mantenimiento/models/cliente-response.model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-subdividir-item-contabilidad',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, InputComponent, DobleInputComponent, FormsModule, UiRowRegistroComprasSireComponent],
  templateUrl: './md-subdividir-item-contabilidad.component.html',
  styles: ``,
  animations: [fadeInOut],
  providers: [ContabilidadRegComprasStore]
})
export class MdSubdividirItemContabilidadComponent {

  readonly store_contabilidad = inject(ContabilidadRegComprasStore)
  private readonly sesion = inject(SesionService)
  private readonly tProyectosService = inject(TProyectosService)
  private readonly centroCostosService = inject(CentroCostoService)
  private readonly planCuentasRecursosService = inject(PlanCuentasRecursosService)
  private readonly medioPagoService = inject(MedioPagoService)
  private readonly formateador = inject(FormateadorService)
  private readonly alertError = inject(AlertErrorService)
  private readonly modalService = inject(NgbActiveModal)

  inputTable = viewChild<TemplateRef<any>>('inputTable')

  title = `Subdividir cuenta`
  padding = 'pb-2'
  wlabel = 120

  enabledReferenciaContable = this.sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)
  monedaList = this.sesion.getMonedas()
  dhList = dhList
  gastosList = GASTOS_VINCULADOS

  rxMediosPago = tsiResource(() => this.medioPagoService.getMediosPago())
  rxColumnaCompras = tsiResource(() => this.planCuentasRecursosService.findAllColumnaCompras())
  rxCuentas = tsiResource(() => this.planCuentasRecursosService.findAll())
  rxProyectos = tsiResource(() => this.tProyectosService.findAll())
  rxCentroCostos = tsiResource(() => this.centroCostosService.findAll())

  sender: DetalleMantenerAsiento = {}
  header = signal<TableData[]>(datatableSubdividirItemContabilidad)
  details = signal<DetalleMantenerAsiento[]>([])
  haveData = computed(() => this.details().length > 0)

  numDividir = signal<number>(null)

  valuesTable = new Set(['concep', 'ccosto', 'subcco', 'proyec', 'importe', 'codclir', 'codenv'])
  mapInterlocutor = signal(new Map<number, DireccionEnvio[]>())
  ccostoMap = signal(new Map<string, CentroCostoResponse>())

  enableSubccosto = computed(() => {
    const ccostos = this.ccostoMap()
    return (id: string) => ccostos.get(id)?.succcosto == 'S'
  })

  constructor() {
    effect(() => {
      if (this.rxCuentas.success()) {
        const lstCuentas = this.rxCuentas.data()
        const cuenta = lstCuentas.find(c => c.cuenta == this.sender.cuenta)
        this.store_contabilidad.onCuenta(cuenta)
        this.sender.descuenta = cuenta ? cuenta.nombre : this.sender.descuenta
        this.store_contabilidad.initData(mapToIContabilidad(this.sender))
      }
      // if (this.rxCentroCostos.data()) {
      //   const lstCcosto = this.rxCentroCostos.data()
      //   const ccosto = lstCcosto.find(c => c.codigo == this.sender.ccosto)
      //   this.store_contabilidad.onCcosto(ccosto)
      // }
    })

    effect(() => {
      if (this.inputTable()) {
        this.header.update(current => current.map(col => this.valuesTable.has(col.fieldname) ? { ...col, template: this.inputTable() } : col))
      }
    })
  }

  onCcosto(ccosto: CentroCostoResponse, id: string) {
    this.ccostoMap.update(map => {
      const next = new Map(map)
      next.set(id, ccosto)
      return next
    })
  }

  disabledCcosto(disabled: boolean, id: string) {
    if (disabled) return
    this.ccostoMap.update(map => {
      const next = new Map(map)
      next.delete(id)
      return next
    })
    this.setDisabledCcosto(id)
  }

  setDisabledCcosto(id: string) {
    this.details.update(current => current.map(i => i.idListTsi == id ? {
      ...i,
      subcco: '',
      dessubcco: '',
      disabledSubcco: false
    } : i))
  }

  procesar = () => {
    const size = this.numDividir()
    if (!size) {
      this.details.set([])
      return
    }
    const baseFn = (importe: number) => Math.floor((importe / size) * 100) / 100

    const { idListTsi, ...det } = this.sender;
    const total = Number(det.importe);
    const totalMN = Number(det.impor01)
    const totalME = Number(det.impor02)

    const base = baseFn(total);
    const baseMN = baseFn(totalMN);
    const baseME = baseFn(totalME);

    let acum = 0;
    let acumMN = 0;
    let acumME = 0;

    const safeDet: DetalleMantenerAsiento = { ...det, disabledCCosto: !!det.ccosto, disabledSubcco: !!det.subcco }

    const arr = Array.from({ length: size }, (_, i) => {
      let importe = base;
      let impor01 = baseMN;
      let impor02 = baseME;

      if (i == size - 1) {
        importe = formatFloat(total - acum);
        impor01 = formatFloat(totalMN - acumMN);
        impor02 = formatFloat(totalME - acumME);
      }
      acum += importe;
      acumMN += impor01;
      acumME += impor02;
      return { ...safeDet, item: i + 1, importe, impor01, impor02 }
    })

    const data = this.formateador.procesarLista(arr, this.header())
    this.saveMap(data)
    this.details.set(data)
  }

  onCliente(data: ClienteResponse, item: number) {
    this.mapInterlocutor.update(old => {
      const newMap = new Map(old);
      newMap.set(item, data.direccionesenvio);
      return newMap;
    });
  }

  disabledCliente(disabled: boolean, item: number) {
    if (disabled) return
    this.mapInterlocutor.update(old => {
      const newMap = new Map(old);
      newMap.delete(item);
      return newMap;
    })
    this.details.update(old => old.map(row => ({ ...row, codenv: row.item == item ? null : row.codenv })))
  }

  private buildIndex<T extends { codigo?: string, cuenta?: string }>(list: T[]): Map<string, T> {
    return new Map(list.map(item => [item.codigo ?? item.cuenta, item]))
  }

  private saveMap(lst: DetalleMantenerAsiento[]) {
    const ccostoIndex = this.buildIndex<CentroCostoResponse>(this.rxCentroCostos.data())
    for (const item of lst) {
      if (item.ccosto) {
        const ccosto = ccostoIndex.get(item.ccosto)
        if (ccosto) {
          this.ccostoMap.update(map => {
            if (map.has(item.idListTsi)) return map
            const next = new Map(map)
            next.set(item.idListTsi, ccosto)
            return next
          })
        }
      }
    }
  }

  validaContabilidad = (data:DetalleMantenerAsiento[]) => {
    const extraerErrores = (data: DetalleMantenerAsiento) => {
      const {concep, disabledCCosto, disabledSubcco, disabledProyec, disabledClienteRef, codenv} = data
      const errores = []
      if (!concep) errores.push('Concepto es requerido')
      const ccostoValida = this.store_contabilidad.enableCcosto()
      if (ccostoValida && !disabledCCosto) errores.push('Centro de costo es requerido')
      const subccoValida = this.enableSubccosto()(data.idListTsi)
      if (subccoValida && !disabledSubcco) errores.push('Subcentro de costo es requerido')
      const proyecValida = this.store_contabilidad.enableProyecto()
      if (proyecValida && !disabledProyec) errores.push('Proyecto es requerido')
      if (this.enabledReferenciaContable){
        if (!disabledClienteRef) errores.push('Cliente es requerido')
        if (!codenv) errores.push('Dirección de envío es requerida')
      }
      return errores
    }

    const errores = data.reduce((acc, item) => {
      const errores = extraerErrores(item)
      if (errores.length > 0) {
        acc.push({ item: item.item, errores })
      }
      return acc
    }, [])

    if (errores.length > 0) {
      const message = errores.map(e => `Item ${e.item}: ${e.errores.join(', ')}`).join('<br>')
      this.alertError.mostrarModalError(message)
      return false
    }
    return true
  }

  valida = () => {
    const sumDetails = formatFloat(sumarValores(this.details(), 'importe'))
    const importe = formatFloat(this.sender.importe)
    const dif = sumDetails - importe
    if (dif == 0) return true

    const sumFormat = formatDecimal(sumDetails, '1.2-2')
    const importeFormat = formatDecimal(importe, '1.2-2')
    const difFormat = formatDecimal(Math.abs(dif), '1.2-2')

    const message =
      dif > 0
        ? `La suma de los importes (${sumFormat}) de la tabla excede el importe inicial (${importeFormat}) por ${difFormat}.`
        : `La suma de los importes (${sumFormat}) de la tabla es menor que el importe inicial (${importeFormat}) por ${difFormat}.`;
    this.alertError.mostrarModalError(message)
    return false;
  }

  save = () => {
    if (!this.validaContabilidad(this.details())) return
    if (!this.valida()) return
    const sendDetails = this.details().map(d => {
      const importe = cleanNumber(d.importe)
      const impor01 = cleanNumber(d.impor01)
      const impor02 = cleanNumber(d.impor02)
      const isDebe = d.dh == 'D'
      return ({
        ...this.sender,
        importe,
        impor01,
        impor02,
        debe01: isDebe ? impor01 : 0,
        debe02: isDebe ? impor02 : 0,
        haber: isDebe ? 0 : importe,
        haber01: isDebe ? 0 : impor01,
        haber02: isDebe ? 0 : impor02,
        concep: d.concep,
        
        ccosto: d.disabledCCosto ? d.ccosto : null,
        desccosto: d.disabledCCosto ? d.desccosto : null,
        
        subcco: d.disabledSubcco ? d.subcco : null,
        dessubcco: d.disabledSubcco ? d.dessubcco : null,

        proyec: d.disabledProyec ? d.proyec : null,
        desproyec: d.disabledProyec ? d.desproyec : null,
        codclir: d.disabledClienteRef ? d.codclir : null,
        desclir: d.disabledClienteRef ? d.desclir : null,
        codenv: d.codenv
      })

    })
    this.modalService.close(sendDetails)
  }

}
