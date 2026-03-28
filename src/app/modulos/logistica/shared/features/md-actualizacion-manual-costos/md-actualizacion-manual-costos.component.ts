import { Component, computed, inject, signal } from '@angular/core';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { SesionService } from 'core-tsi';
import { GuiaInternaServiciosDespachoResponse } from 'modulos/logistica/guia-interna-servicios-despacho/models/guia-interna-servicios-despacho-response.model';
import { ButtonComponent, DobleInputComponent, InputComponent, InputRadioComponent, Recursos, ToastService, MdGenericoComponent } from 'ng-components-tsi';
import { FORMULARIOS, ItemGenerico } from 'shared-tsi';
import { ActualizacionManualCostosManagerService } from '../../services/actualizacion-manual-costos-manager.service';
import { CostoDocumento } from '../../models/costo-documento.model';
import { datatableDetalleComercialLogistica } from '@shared/modulos/comercial-logistica/utils/datatable';
import { buildDetalleCostoColumnConfig } from '../../helpers/generate-detalle-config';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { forkJoin, switchMap } from 'rxjs';

@Component({
  selector: 'app-md-actualizacion-manual-costos',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, InputRadioComponent, TableDetalleComponent],
  templateUrl: './md-actualizacion-manual-costos.component.html',
  styleUrl: './md-actualizacion-manual-costos.component.scss'
})

export class MdActualizacionManualCostosComponent {

  private actualizacionManualCostosManagerService = inject(ActualizacionManualCostosManagerService)

  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  title = 'Actualización manual de costos por guía interna'
  padding = 'pb-2'
  wlabel = 110

  monedasList = this.sesion.getMonedas()
  igvList: ItemGenerico[] = [
    { codigo: true, descri: 'Sí' },
    { codigo: false, descri: 'No' }
  ]

  recursos = signal<Recursos>({})
  sender = signal<GuiaInternaServiciosDespachoResponse>({})

  disabledTc = signal<boolean>(true)
  disabledIgv = signal<boolean>(true)

  detalle = signal<DetalleDocumentosCab[]>([])
  haveDetalle = computed(() => this.detalle().length > 0)
  tableHeader = [...datatableDetalleComercialLogistica]

  ngOnInit() {
    this.getRecursos(this.sender().id)
    this.getDetalle()
    this.findDetalle()
  }

  getRecursos(isIngreso: string = 'I') {
    let moting = isIngreso == 'I' ? true : false
    this.sharedComercialLogisticaService.findAllRecursosByTipoDoc(103, moting).subscribe({
      next: (res) => this.recursos.set(res),
      error: () => { this.toast.error('Error', 'Ocurrió un error al cargar los recursos.') }
    })
  }

  getDetalle() { buildDetalleCostoColumnConfig(this, FORMULARIOS.modal_detalle_actualizacionManualCostos) }

  findDetalle() {
    this.actualizacionManualCostosManagerService.findCostoDocumento(this.sender().numint).subscribe({
      next: (res) => { this.detalle.set(res), console.log(this.detalle()) },
      error: () => this.toast.error('Error', 'Ocurrió un error al cargar los datos del documento.')
    })
  }

  updateCabecera() {
    const { factura, fecFactura, gremision, fecGremision, comentario, observacion, numint } = this.sender()
    const sender: CostoDocumento = {
      facpro: factura,
      ffacpro: fecFactura,
      guipro: gremision,
      fguipro: fecGremision,
      observ: comentario,
      presen: observacion,
      numint: numint
    }
    this.actualizacionManualCostosManagerService.updateCostoDocumentoCabecera(sender).subscribe({
      next: () => this.toast.success('Éxito', 'La cabecera de la guía se modificó correctamente.'),
      error: () => this.toast.error('Error', 'Ocurrió un error al actualizar el costo del documento.')
    })
  }

  updateDetalle() {
    const tipcam = this.sender().tipcam
    const incigvBoolean = this.sender().incigv
    const incigvDetalle = incigvBoolean ? 'S' : 'N'
    const updatedDetalle = this.detalle().map(item => ({
      ...item,
      tipcam: !this.disabledTc() ? tipcam : item.tipcam,
      incigv: !this.disabledIgv() ? incigvDetalle : item.incigv
    }))
    this.detalle.set(updatedDetalle)
    const requests = this.detalle().map(item => this.actualizacionManualCostosManagerService.updateCostoDocumentoDetalle(item))
    forkJoin(requests).pipe(switchMap(() => this.actualizacionManualCostosManagerService.findCostoDocumento(this.sender().numint)))
      .subscribe({
        next: (res) => {
          this.detalle.set(res)
          this.toast.success('Éxito', 'Todos los detalles fueron modificados correctamente.')
        },
        error: () => { this.toast.error('Error', 'Ocurrió un error al actualizar uno o más detalles.') }
      })
  }
}