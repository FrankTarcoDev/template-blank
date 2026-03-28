import { Component, computed, inject, signal } from '@angular/core';
import { datatableDocumentosPendientes } from '../../utils/datatable';
import { DocumentosPendientesResponse } from '../../models/documentos-pendientes-response';
import { DropdownMenuComponent, DropdownOption, MdGenericoComponent, TableAdvanceComponent } from 'ng-components-tsi';
import { DocumentosPendientesFunciones, opcionesDocumentoPendiente } from '../../helper/crear-opciones-menu-list';
import { ModalsCxcService } from '@cuentas-cobrar/planilla-shared/data-access/modals-cxc.service';
import { DocumentosPendientesService } from '../../data-access/documentos-pendientes.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-md-documento-pendiente',
  imports: [MdGenericoComponent, TableAdvanceComponent, DropdownMenuComponent],
  templateUrl: './md-documento-pendiente.component.html',
  styles: ``
})
export class MdDocumentoPendienteComponent {
  private readonly modalCxcService = inject(ModalsCxcService)
  private readonly documentosPendientesService = inject(DocumentosPendientesService)
  tableHeader = datatableDocumentosPendientes
  numint = signal<number>(null)
  rxDocumentoPendiente = rxResource({
    request: () => this.numint(),
    loader: ({ request }) => this.documentosPendientesService.getDocumentoPendiente(request)
  })
  dataList = computed(() => this.rxDocumentoPendiente.value() ?? [])
  hasData = computed(() => this.dataList().length > 0)
  opcionesDropdownTable(row: any): DropdownOption[] {

    const funciones = {
      trazabilidad: (r) => this.detalleCxcCliente(r),
      cobranza: (r) => this.gestionCobranza(r),
      seguimiento: (r) => this.historialSeguimiento(r)
    }

    return opcionesDocumentoPendiente(row, funciones as DocumentosPendientesFunciones)
  }
  detalleCxcCliente(row: DocumentosPendientesResponse) {
    this.modalCxcService.openDetalleClienteCxc(row.codcli, false, true, null, row.numint)
  }

  gestionCobranza(row: DocumentosPendientesResponse) {
     this.modalCxcService.openGestionCobranza(row, () => this.rxDocumentoPendiente.reload())
  }

  historialSeguimiento(row: DocumentosPendientesResponse) {
    this.modalCxcService.openHistorialSeguimiento(row.numint)
  }
}
