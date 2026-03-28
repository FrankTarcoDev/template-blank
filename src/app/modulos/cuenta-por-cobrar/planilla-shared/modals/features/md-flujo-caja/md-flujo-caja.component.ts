import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, output, signal, TemplateRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { RegistroFlujoCaja } from '@contabilidad/modals/models/flujo-caja.model';
import { datatableDetalleFlujoCaja } from '@contabilidad/modals/utils/datatable';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { reiniciarIndices } from '@shared/modulos/comercial-logistica/utils/funciones';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { ButtonComponent, DropdownMenuComponent, DropdownOption, InputComponent, MdGenericoComponent, TableData, TableSimpleComponent, ToastService } from 'ng-components-tsi';
import { cleanNumber } from 'shared-tsi';
import { cabeceraStrategies } from './helper/cabecera.strategies';
import { mapDocVariosToOperaciones } from './helper/flujo-caja-mappers';
import { keyCxc } from '@cuentas-cobrar/planilla-shared/ui/utils/constantes';
import { keyCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';

@Component({
  selector: 'app-md-flujo-caja',
  imports: [MdGenericoComponent,ButtonComponent,InputComponent,DobleInputBuscarComponent,DropdownMenuComponent,FormsModule,DecimalPipe,TableSimpleComponent],
  templateUrl: './md-flujo-caja.component.html',
  styleUrl: './md-flujo-caja.component.scss'
})
export class MdFlujoCajaComponent {
  private readonly modalsComercial = inject(ModalsComercialLogisticaService)
  private readonly modalsContabilidad = inject(ModalsContabilidadService)
  private flujoCajaService = inject(FlujoCajaService)
  private sesion = inject(SesionService)
  private toast = inject(ToastService)
  private decimalPipe = inject(DecimalPipe)
  keyPlanilla = signal<keyCxc | keyCxp>(keyCxc.COBRANZA)
  wlabel = 120
  detalle: any[] = []
  depositos: any[] = []
  operaciones = signal<any[]>([])
  cabecera = computed(() =>{
    // const {deposito, tipmon, impor01, impor02} = this.depositos[0] || {}
    // return {
    //   operacion: this.detalle.length,
    //   importe: formatNumber(this.decimalPipe, deposito),
    //   moneda: tipmon || '',
    //   importeMN: formatNumber(this.decimalPipe, impor01 || 0),
    //   importeME: formatNumber(this.decimalPipe, impor02 || 0)
    // }
    const operacion = this.detalle.length
    const key = this.keyPlanilla();
    const builder = cabeceraStrategies.get(key)
    const context = {
      operacion,
      decimalPipe: this.decimalPipe,
      depositos: this.depositos,
      detalle: this.detalle
    }
    if (!builder) {
      return {
        operacion,
        importe: '',
        moneda: '',
        importeMN: '',
        importeME: '',
      };
    }

    return builder(context);
  })
  planilla: any = {}
  hasOperaciones = computed(() => this.operaciones().length > 0)
  isVisibleLiquidar = linkedSignal(() => this.hasOperaciones() && !this.operaciones().some(op => op.situac == 'A'))
  inputs = viewChild<TemplateRef<any>>('inputTable')
  tableHeader = signal<TableData[]>(datatableDetalleFlujoCaja)
  tableInputs = ['concep', 'coduni', 'codflu']
  importeTotalMN = computed(() => this.operaciones().reduce((total, item) => total + cleanNumber(item.impor01), 0))
  importeTotalME = computed(() => this.operaciones().reduce((total, item) => total + cleanNumber(item.impor02), 0))

  emitLiquidar = output<void>()
  isFlujoLiquidacion = signal(false)
  viewButtonGenerate = signal(true)
  optionsDropdownDetalle(data: any): DropdownOption[] {
      return [
        { text: 'Dividir', icon: 'trazabilidad', action: () => this.modalsComercial.openReplicarRegistro<number>((result) => this.openModalDividirMonto(data, result, this.planilla.moneda))}
      ]
  }
  constructor() {
    effect(() => {
      if (this.inputs()) {
        this.tableHeader.update(current => current.map(col => this.tableInputs.includes(col.fieldname) ? { ...col, template: this.inputs() } : col))
      }
    })
  }
  
   ngOnInit() : void {
    if(this.isFlujoLiquidacion()){
      this.operaciones.update(current => current.map(op => ({...op, disabledFlujo: true, disabledUnidad: true})))
      return;
    };
    this._loadOperaciones()
   }

  private _loadOperaciones() {
    this.flujoCajaService.findFlujoCajaByPlanilla(this.planilla.libro, this.planilla.periodo, this.planilla.mes,this.planilla.asiento, this.planilla.item ?? '').subscribe({
      next: (res) => {
        this.operaciones.set(res)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No tiene flujo.')
      }
    })
  }
  private _calculateImporteTotal() {
    const isPen = this.planilla.moneda == 'PEN'
    return this.detalle.reduce((total, item) => {
      const importe = isPen ? cleanNumber(item.impor01) : cleanNumber(item.impor02)
      return total + importe
    }, 0)
  }
  private _calculatePorcentajes() {
    const total = this._calculateImporteTotal()
    const isPen = this.planilla.moneda == 'PEN'
    return this.detalle.map(det => {
      const importe    = isPen ? cleanNumber(det.impor01) : cleanNumber(det.impor02)
      const porcentaje = total > 0 ? (importe / total) * 100 : 0
      return porcentaje
    })
  }
  private _generateOperacionesCobranza() {
    const {deposito, tcamb01, tcamb02 ,cuenta, tipmon, dh, impor01:deposito01, impor02:deposito02} = this.depositos[0]
    const {libro, periodo, mes, asiento , codflu , coduni, desflu, desuni} = this.planilla
    const porcentajes = this._calculatePorcentajes()
    let acumImpor01 = 0
    let acumImpor02 = 0
    return this.detalle.map((det, index) => {
      const porcentaje =  porcentajes[index]
      const isLast     =  index == this.detalle.length -1

      const importe    =  porcentaje * deposito / 100
      const impor01    =  importe * tcamb01
      const impor02    =  importe * tcamb02

      acumImpor01 += impor01
      acumImpor02 += impor02
    
      return {
        libro,
        periodo,
        mes,
        secuencia: asiento,
        item: index + 1,
        concep: `REF-${det.docume}`,
        coduni,
        disabledUnidad: !!coduni,
        codflu,
        disabledFlujo: !!codflu,
        tipdep: det.tipdep,
        cuenta,
        importe,
        tipmon,
        impor01: isLast ? impor01 + (deposito01 - acumImpor01) : impor01,
        impor02: isLast ? impor02 + (deposito02 - acumImpor02) : impor02,
        tcamb01,
        tcamb02,
        situac: 'A',
        ucreac: this.sesion.getCodUser(),
        uactua: '',
        fcreac: '',
        factua: '',
        desflu,
        desuni,
        dh,
        numint: det.numint,
        cajaori: this.keyPlanilla() === keyCxp.PLANILLA_PAGO ? 3 : 2,
        codigo: det.doc_codcli,
        razon: det.doc_razonc,
        serie: det.doc_serie,
        numero: det.doc_numero,
        tdocum: det.tipdoc,
        fdocum: det.doc_femisi
      }
    })
  }
  generateOperaciones() {
    const operacionesStrategy  = {
      [keyCxc.COBRANZA]: () => this._generateOperacionesCobranza(),
      [keyCxc.DOCUMENTOS_VARIOS]: () => mapDocVariosToOperaciones(this.planilla, this.detalle, this.sesion.getCodUser()),
      [keyCxp.PLANILLA_PAGO]: () => this._generateOperacionesCobranza(),
      [keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS]: () => mapDocVariosToOperaciones(this.planilla, this.detalle, this.sesion.getCodUser()),
    }
    const strategy = operacionesStrategy[this.keyPlanilla()]
    this.operaciones.set(strategy())
  }

  openModalDividirMonto(row: RegistroFlujoCaja, cantidad: number, moneda: string) {
    this.modalsContabilidad.openModalDividirMontoDinamico<RegistroFlujoCaja[]>(row, cantidad, moneda, (result: RegistroFlujoCaja[]) => this.insertarLista(row.item, result))
  }
  insertarLista(afterItem: number, nuevosItems: RegistroFlujoCaja[]) {
    if (!nuevosItems.length) return
    this.operaciones.update(current => {
        const lista = [...current]
        const index = lista.findIndex(r => r.item == afterItem)
        if (index === -1) return current
        lista.splice(index, 1, ...nuevosItems)
        reiniciarIndices(lista, 'item')
        return lista
    })
  }
  onSave(){
    this.flujoCajaService.save(this.operaciones()).subscribe({
      next: () => {
        this.isVisibleLiquidar.set(true)
        this.toast.success('Éxito', 'Se guardó correctamente.')
      },
      error: (err) => {
        this.toast.error('Error', err.error)
      }
    })
  }
  onLiquidar(){
    const operacionesLiquidar = this.operaciones().map(op => ({...op, situac: 'B', uactua: this.sesion.getCodUser()}))
    this.flujoCajaService.update(operacionesLiquidar).subscribe({
      next: () => {
        this.emitLiquidar.emit()
        this.toast.success('Éxito', 'Se liquidó correctamente.')
      },
      error: (err) => {
        this.toast.error('Error', err.error)
      }
    })
  }
  onDesliquidar(){
    this.operaciones.update(current => current.map(op => ({...op, situac: 'A', disabledFlujo: false, disabledUnidad: false})))
  }
}
