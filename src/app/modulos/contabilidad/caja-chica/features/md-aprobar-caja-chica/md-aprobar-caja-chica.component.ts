import { Component, inject } from '@angular/core';
import { CabeceraCajaChica, DetalleCajaChica } from '../../models/caja-chica-request';
import { MdGenericoComponent, InputComponent, DobleInputComponent, TableSimpleComponent, DropdownMenuComponent, AlertConfirmationService, DropdownOption, TableAdvanceOptimizadaComponent, FormateadorService, ToastService, handleErrorsApi, AlertErrorService } from "ng-components-tsi";
import { DatePipe, DecimalPipe } from '@angular/common';
import { DocumentosAdjuntosActionService } from '../../../../../shared/data-access/documentos-adjuntos-action.service';
import { SesionService } from 'core-tsi';
import { datatableDetalleAprobacionCajaChica } from '../../utils/datatable';
import { CajaChicaService } from '../../data-access/caja-chica.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { SITUACIONES } from '../../../../../shared/utils/general/constantes-contabilidad';
import { validaArray } from 'shared-tsi';
import { CajaChicaManagerService } from '../../data-access/caja-chica-manager.service';
import { CajaChicaAprobacionRequest } from '../../models/caja-chica-aprobacion-request';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-aprobar-caja-chica',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent, DropdownMenuComponent, DecimalPipe, TableAdvanceOptimizadaComponent],
  templateUrl: './md-aprobar-caja-chica.component.html',
  styles: ``
})
export class MdAprobarCajaChicaComponent {

  dataList: DetalleCajaChica[] = []
  header: CabeceraCajaChica = {}
  tableHeader = datatableDetalleAprobacionCajaChica

  private cajaChicaService = inject(CajaChicaService)
  private cajaChicaManagerService = inject(CajaChicaManagerService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)
  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)
  private readonly sesion = inject(SesionService)
  private readonly formateadorService = inject(FormateadorService)

  // private planillaService = inject(PlanillaCxpService)

  // private alertService = inject(AlertService)

  // private modalService = inject(NgbActiveModal)
  rxTotales = rxResource({
    loader: () => this.cajaChicaService.getSaldo(this.header.tipo, this.header.docume)
  })

  title = 'Aprobacion de caja chica'
  padding = 'pb-1'
  wlabel = 120

  monedaList = this.sesion.getMonedas()

  ngOnInit() {
    this.dataList = this.formateadorService.procesarLista(this.dataList, this.tableHeader)
  }

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      { icon: 'trazabilidad', text: 'Documentos adjuntos', action: () => this.documentosAdjuntos(row) }
    ]
  }

  documentosAdjuntos(row: DetalleCajaChica) {
    const { tipo, docume } = row
    this.adjuntoService.openAdjuntosCompr010(tipo, docume)
  }

  validacion() {
    const noAnulados = this.dataList.filter(item => item.situac != SITUACIONES.ANULADO)
    if (noAnulados.length == 0) {
      this.toast.error('Error', 'No hay documentos para aprobar.')
      return false;
    }
    const noContabilizados = noAnulados.filter(item => item.situac != SITUACIONES.CONTABILIZADO)
    if (validaArray(noContabilizados)) {
      const detalle = noContabilizados
        .map(item => `${item.tipo}-${item.docume}`)
        .join(', ');
      this.toast.error('Error', `Los siguientes documentos no están contabilizados: ${detalle}`);
      return false;
    }
    return true;
  }

  async aprobarDesaprobar(usecase: 'S' | 'N') {
    if (usecase === 'S' && !this.validacion()) return;

    const mapAction = {
      'S': { message: 'aprobar', resultApi: 'aprobó' },
      'N': { message: 'desaprobar', resultApi: 'desaprobó' }
    }[usecase];

    const { message, resultApi } = mapAction
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: `¿Está seguro de ${message} el documento?` })

    if (!result) return
    const sender: CajaChicaAprobacionRequest = {
      tipo: this.header.tipo,
      docume: this.header.docume,
      aprobacion: usecase,
      comentario: result
    }
    this.cajaChicaManagerService.aprobarDesaprobar(sender).subscribe({
      next: () => this.handleSuccesAprobacion(resultApi),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  handleSuccesAprobacion(message: string = 'aprobó') {
    this.toast.success('Éxito', `Se ${message} correctamente.`)
    this.modalService.close(true)
  }

}
