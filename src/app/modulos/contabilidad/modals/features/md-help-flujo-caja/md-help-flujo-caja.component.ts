import { Component, computed, effect, inject, linkedSignal, signal, TemplateRef, viewChild } from '@angular/core';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { UiRowRegistroComprasSireComponent } from "@contabilidad/registro-compras/ui/ui-row-registro-compras-sire/ui-row-registro-compras-sire.component";
import { AlertErrorService, ButtonComponent, FormateadorService, handleErrorsApi, MdGenericoComponent, TableData, ToastService } from "ng-components-tsi";
import { ImpresionesContabilidadService } from '@contabilidad/shared/data-access/impresiones-contabilidad.service';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { datatableDetalleFlujoCaja } from '@contabilidad/modals/utils/datatable';
import { RegistroFlujoCaja } from '@contabilidad/modals/models/flujo-caja.model';
import { sumarValores, validaArray } from 'shared-tsi';
import { SITUACIONES_FLUJO_CAJA } from '@configuracion/flujo-caja/utils/constantes';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { UnidadNegocioService } from '@configuracion/unidad-negocio/data-access/unidad-negocio.service';
import { tsiResource } from '@shared/utils/general/utils-mover-update';

@Component({
  selector: 'app-md-help-flujo-caja',
  imports: [MdGenericoComponent, ButtonComponent, UiRowRegistroComprasSireComponent, DecimalPipe, DobleInputBuscarComponent, FormsModule],
  templateUrl: './md-help-flujo-caja.component.html',
  styles: ``
})
export class MdHelpFlujoCajaComponent {

  title = `Flujo de caja de movimientos bancarios`

  private service = inject(FlujoCajaService)
  private readonly unidadService = inject(UnidadNegocioService)
  private readonly impresiones = inject(ImpresionesContabilidadService)
  private readonly formateador = inject(FormateadorService)
  private readonly alertError = inject(AlertErrorService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  tableHeader = signal<TableData[]>(datatableDetalleFlujoCaja)

  inputs = viewChild<TemplateRef<any>>('inputTable')
  tableInputs = ['concep', 'coduni', 'codflu']

  dataList = signal<RegistroFlujoCaja[]>([])
  details = linkedSignal(() => !validaArray(this.dataList()) ? [] : this.formateador.procesarLista( this.dataList(), this.tableHeader()) )

  haveData = computed(() => this.details().length > 0 )
  sumMN = computed(() => sumarValores(this.details(), 'impor01') )
  sumME = computed(() => sumarValores(this.details(), 'impor02') )
  isLiquidate = linkedSignal(() => this.details().some(item => item.situac == SITUACIONES_FLUJO_CAJA.LIQUIDADO))

  rxFlujo = tsiResource(() => this.service.findAll())
  rxUnidades = tsiResource(() => this.unidadService.findAll())

  print = (libro:string, periodo:number, mes: number, asiento: number) => this.impresiones.printAsientoContabilizadoPDF(libro, periodo, mes, asiento)
  
  constructor() {
    effect(() => {
      if (this.inputs()) {
        this.tableHeader.update(current => current.map(col => this.tableInputs.includes(col.fieldname) ? { ...col, template: this.inputs() } : col))
      }
    })
  }

  change = () => this.isLiquidate.update(current => !current)

  save() {
    const details = this.details().map(item => ({...item, situac: SITUACIONES_FLUJO_CAJA.LIQUIDADO}))
    this.service.update(details).subscribe({
      next:() => {
        this.toast.success('Exito', 'Se liquido correctamente')
        this.modalService.close(true)
      },
      error:(err) => handleErrorsApi(err, this.alertError)
    })
  }

}
