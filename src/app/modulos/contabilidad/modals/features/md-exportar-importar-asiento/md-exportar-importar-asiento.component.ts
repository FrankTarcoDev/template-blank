import { Component, computed, inject, signal } from '@angular/core';
import { TipoPersonalService } from '@configuracion/tipo-personal/data-access/tipo-personal.service';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { MantenerAsientoService } from '@contabilidad/mantener-asiento/data-access/mantener-asiento.service';
import { MantenerAsientoResponse } from '@contabilidad/mantener-asiento/models/mantener-asiento-response';
import { DescargasContabilidadService } from '@contabilidad/shared/data-access/descargas-contabilidad.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { MdGenericoComponent, InputComponent, ButtonComponent, BadgeComponent, AlertaComponent, handleResource, TableAdvanceComponent, TableData, handleSuccessResult, handleEmptyResult, ToastService, AlertErrorService } from "ng-components-tsi";
import { allMesesWithApertura, errorImpresion, fechaActual, formatDateToDDMMYYYY, to } from 'shared-tsi';

export type ExportaImportaUseCase = 'general' | 'remuneraciones' | 'liquidaciones' | 'provisiones' | 'depreciaciones'

@Component({
  selector: 'app-md-exportar-importar-asiento',
  imports: [MdGenericoComponent, InputComponent, ButtonComponent, BadgeComponent, AlertaComponent, TableAdvanceComponent],
  templateUrl: './md-exportar-importar-asiento.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export class MdExportarImportarAsientoComponent {

  private readonly libroContableService = inject(LibroContableService)
  private readonly mantenerAsientoService = inject(MantenerAsientoService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)
  private readonly tipoPersonalService = inject(TipoPersonalService)
  private readonly descargasContabilidad = inject(DescargasContabilidadService)

  textAlerta = `El sistema recalculará la moneda extranjera en base al tipo de cambio de la fecha (${formatDateToDDMMYYYY(fechaActual)})`
  wlabel = 70
  padding = 'pb-2'

  rxLibros = handleResource(() => this.libroContableService.findByClase(20))
  lstLibros = computed(() => this.rxLibros.value() ?? [])

  usecase = signal<ExportaImportaUseCase>('general')
  rrhhUsecase = new Set(['remuneraciones', 'liquidaciones', 'provisiones'])
  
  rrhhMode = computed(() => this.rrhhUsecase.has(this.usecase()) ? true : null)
  depreciacionMode = computed(() => this.usecase() == 'depreciaciones')

  title = computed(() => this.rrhhMode() || this.depreciacionMode() ? `Exportar e importar ${this.usecase()}` : 'Exportar e importar')

  rxPersonal = handleResource(() => this.tipoPersonalService.findAll(), this.rrhhMode)
  lstPersonal = computed(() => this.rxPersonal.value() ?? [])

  lstMeses = allMesesWithApertura

  libro: string = ''
  periodo: number = 0;
  mes: number = 0;
  tiptra: string;

  dataList = signal<MantenerAsientoResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)

  tableHeader: TableData[] = [
    { caption: '', fieldname: '', tipo: 'radio-input', event: true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile: true },
    { caption: 'Fecha', fieldname: 'fecha', tipo: 'fecha', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep' },
  ]

  dataSelected = signal<MantenerAsientoResponse>(null)
  haveSelected = computed(() => !!this.dataSelected())

  showOptions = computed(() => this.rrhhMode() || this.depreciacionMode() )
  enabledExport = computed(() => {
    if (this.rrhhMode() || this.depreciacionMode()) return true
    return this.haveSelected()
  })

  checkAsiento(data: MantenerAsientoResponse) {
    this.dataSelected.set(data)
  }

  buscar() {
    this.mantenerAsientoService.findAll({ libro: this.libro, periodo: this.periodo, mes: this.mes, situac: '2' }).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  private recordApi: Record<ExportaImportaUseCase, (r: MantenerAsientoResponse) => Promise<File>> = {
    'general': (r) => this.descargasContabilidad.downloadFormatoAsientoExcelPromise(r.libro, r.periodo, r.mes, r.asiento),
    'remuneraciones': (r) => this.descargasContabilidad.downloadFormatoAsientoRRHHExcelPromise(r.tiptra, r.periodo, r.mes, 1),
    'liquidaciones': (r) => this.descargasContabilidad.downloadFormatoAsientoRRHHExcelPromise(r.tiptra, r.periodo, r.mes, 2),
    'provisiones': (r) => this.descargasContabilidad.downloadFormatoAsientoRRHHExcelPromise(r.tiptra, r.periodo, r.mes, 3),
    'depreciaciones': (r) => this.descargasContabilidad.downloadFormatoAsientoDepreciacionExcelPromise(r.periodo, r.mes)
  }

  async close() {
    if (!this.enabledExport()) {
      this.toast.error('Error', 'Debe seleccionar un asiento para exportar')
      return
    }
    const send = this.dataSelected() ?? { libro: this.libro, periodo: this.periodo, mes: this.mes, asiento: null, tiptra: this.tiptra }
    const api = this.recordApi[this.usecase()]
    if (!api) {
      this.toast.error('Error', 'Caso de uso no definido')
      return
    }
    const [error, result] = await to(api(send))
    if(error) {
      errorImpresion(error.error, result => this.alertError.mostrarModalError(result))
      return
    }
    this.modalService.close(result)
  }

}
