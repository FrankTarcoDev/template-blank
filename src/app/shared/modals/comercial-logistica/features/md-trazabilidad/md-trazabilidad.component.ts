import { Component, computed, inject, signal } from '@angular/core';
import { TrazabilidadService } from '../../../../data-access/trazabilidad/trazabilidad.service';
import { DocumentoResponse } from '../../../../models/trazabilidad/documento-response.model';
import { datatableLogTransacciones, datatableTrazabilidad } from '../../../general/utils/datatable';
import { CellRendered, DropdownMenuComponent, DropdownOption, handleResource, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent } from 'ng-components-tsi';
import { ImpresionesComercialService } from '../../../../../modulos/comercial/shared/data-access/impresiones-comercial.service';
import { PRINT_FORMAT, PrintMenuOptions, TIPO_DOCUMENTO, TIPO_DOCUMENTO_DESCRIPCION } from '@shared/utils/general/constantes';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { ImpresionesLogisticaService } from 'modulos/logistica/shared/data-access/impresiones-logistica.service';
import { ImpresionesGeneralService } from '../../data-access/impresiones-general.service';
import { printDocumento } from '@shared/utils/general/functions';
import { renderEstado } from '@shared/utils/general/render-table';
import { docsWithEstado } from '../../utils/constantes';

@Component({
  selector: 'app-md-trazabilidad',
  imports: [MdGenericoComponent, TableAdvanceComponent, NavTabsComponent, TabItemComponent, DropdownMenuComponent],
  templateUrl: './md-trazabilidad.component.html'
})

export class MdTrazabilidadComponent {

  private trazabilidadService = inject(TrazabilidadService)

  private readonly impresionesGeneralService = inject(ImpresionesGeneralService)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly impresionesLogisticaService = inject(ImpresionesLogisticaService)
  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)

  numintLog = signal<number>(null)

  rxTransacciones = handleResource(() => this.trazabilidadService.getDocumentoLogTransaccionesByNumint(this.numintLog()), this.numintLog)

  tableHeader = datatableTrazabilidad
  tableHeaderLogComputed = computed(() => {
    const data = this.rxTransacciones.value() ?? []
    const showEstado = data.some(x => docsWithEstado.includes(x.tipdoc))
    if (showEstado) return datatableLogTransacciones
    return datatableLogTransacciones.filter(c => c.fieldname != 'situacda')
  })

  dataDocumento = signal<DocumentoResponse[]>([])
  infoDocumento = signal<string>('')

  condicionesCeldas: CellRendered[] = [renderEstado]

  activeTab = signal<number>(1)
  dataTab = {
    'traza': { title: 'Trazabilidad', active: 1 },
    'trans': { title: 'Registro de Transacciones', active: 2 }
  }

  printMenuOptions: Partial<Record<TIPO_DOCUMENTO, PrintMenuOptions[]>> = {
    [TIPO_DOCUMENTO.FACTURA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir Ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET }
    ],
    [TIPO_DOCUMENTO.BOLETA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir Ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET }
    ],
    [TIPO_DOCUMENTO.NOTA_CREDITO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.NOTA_DEBITO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.COMPROBANTE_PERCEPCION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.COTIZACION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con descuentos', icon: 'imprimir', tipo: PRINT_FORMAT.A4DESC },
      { text: 'Imprimir ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET },
    ],
    [TIPO_DOCUMENTO.ORDEN_PEDIDO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con códigos adicionales', icon: 'imprimir', tipo: PRINT_FORMAT.A4ADIC },
    ],
    [TIPO_DOCUMENTO.GUIA_REMISION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir ticket', icon: 'imprimir', tipo: PRINT_FORMAT.TICKET },
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.ORDEN_PRODUCCION]: [
      { text: 'Imprimir', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir formato con materiales', icon: 'imprimir', tipo: PRINT_FORMAT.MATERIALS }
    ],
    [TIPO_DOCUMENTO.ORDEN_COMPRA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con calidad y color', icon: 'imprimir', tipo: PRINT_FORMAT.A4COLOR }
    ],
    [TIPO_DOCUMENTO.GUIA_RECEPCION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.TOMA_INVENTARIO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.DOC_IMPORTACION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con calidad y color', icon: 'imprimir', tipo: PRINT_FORMAT.A4COLOR }
    ],
    [TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.REQ_COMPRA]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 },
      { text: 'Imprimir A4 con calidad y color', icon: 'imprimir', tipo: PRINT_FORMAT.A4COLOR }
    ],
    [TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.CONTRATO]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.REQ_RENDICION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ],
    [TIPO_DOCUMENTO.ORDEN_DEVOLUCION]: [
      { text: 'Imprimir A4', icon: 'imprimir', tipo: PRINT_FORMAT.A4 }
    ]
  }

  optionsDropdown(row: DocumentoResponse): DropdownOption[] {
    const options = (this.printMenuOptions[row.tipdoc] || []).map(op => ({ ...op, action: () => this.printPDFbyTipdoc(row, op.tipo) }))
    return [...options, { icon: 'descargar', text: 'Documentos adjuntos', action: () => this.adjuntoService.openAdjuntosCab(row.tipdoc, row.numint) }]
  }

  printPDFbyTipdoc(data: DocumentoResponse, formato: PRINT_FORMAT) {
    printDocumento({ tipoDocumento: data.tipdoc, numint: data.numint, formato },
      { comercial: this.impresionesComercialService, logistica: this.impresionesLogisticaService, general: this.impresionesGeneralService })
  }

  showTransaction(data: DocumentoResponse) {
    const { tipdoc, series, numdoc } = data
    const tipoTexto = TIPO_DOCUMENTO_DESCRIPCION[tipdoc] ?? "Documento"
    const titleDocumento = `${tipoTexto} : ${series} - ${numdoc}`
    this.numintLog.set(data.numint)
    this.infoDocumento.set(titleDocumento)
  }
}