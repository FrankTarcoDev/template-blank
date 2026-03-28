import { Component, computed, effect, inject, signal } from '@angular/core';
import { DocumentoPendiente } from '@layout/models/documentos-pendientes-tsi';
import { DocumentosPendientesTSIService } from '@layout/service/documentos-pendientes-tsi.service';
import { datatableDocPendientes } from '@layout/utils/datatable';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '@shared/data-access/recursos.service';
import { handleResource, MdGenericoComponent, NavTabsComponent, TabItemComponent, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-md-documentos-pendientes-tsi',
  imports: [MdGenericoComponent, TableUltimateComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './md-documentos-pendientes-tsi.component.html',
})

export class MdDocumentosPendientesTsiComponent {

  private documentosPendientesTSIService = inject(DocumentosPendientesTSIService)

  private readonly recursos = inject(RecursosService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  rxDocumentosPendientes = handleResource(() => this.documentosPendientesTSIService.findAll())
  documentosPendientesList = computed(() => this.rxDocumentosPendientes.value())

  vencidosList = computed<DocumentoPendiente[]>(() => {
    const value = this.documentosPendientesList()
    if (!value) return []
    return value.lista.filter(doc => doc.fvenci < this.fechaActual)
  })
  haveVencidos = computed(() => this.vencidosList().length > 0)

  porVencerList = computed<DocumentoPendiente[]>(() => {
    const value = this.documentosPendientesList()
    if (!value) return []
    return value.lista.filter(doc => doc.fvenci >= this.fechaActual)
  })
  havePorVencer = computed(() => this.porVencerList().length > 0)

  rxGlosa52 = handleResource(() => this.documentosPendientesTSIService.findGlosaMaster())
  glosa52List = computed<string[]>(() => {
    const value = this.rxGlosa52.value()
    if (!value?.glosa) return []
    return value.glosa.split('\n')
  })

  fechaActual = this.recursos.getFechaActual()

  tableHeader = datatableDocPendientes

  altoContainer = 495

  activeTab = signal<number>(1)
  dataTab = {
    vencidas: { title: 'Vencidas', active: 1 },
    porvencer: { title: 'Por vencer', active: 2 }
  }

  constructor() {
    effect(() => {
      if (this.rxDocumentosPendientes.error()) {
        this.toast.info('Información', 'No tiene deudas pendientes.')
        this.modalService.close()
      }
    })
  }

  rowClass = (row: DocumentoPendiente) => ({ 'text-error fw-bold': row.fvenci < this.fechaActual })

  eventHandlers = {
    [TABLE_EVENTS.DOUBLE_CLICK]: (data: DocumentoPendiente) => this.printFacturaPDF(data),
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    const handler = this.eventHandlers[usecase]
    handler?.(data)
  }

  printFacturaPDF(_row: DocumentoPendiente) {}

  copyToClipboard(text: string) {
    if (!text) return
    navigator.clipboard.writeText(text).then(() => { this.toast.success('Éxito', 'Se copió correctamente al portapapeles.') })
  }
}