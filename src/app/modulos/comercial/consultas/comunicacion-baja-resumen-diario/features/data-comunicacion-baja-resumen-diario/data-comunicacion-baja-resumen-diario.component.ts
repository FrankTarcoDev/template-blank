import { Component, inject, input } from '@angular/core';
import { configModal, DropdownMenuComponent, TableAdvanceOptimizadaComponent, TableData, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ComunicacionBajaResumenDiarioService } from '../../data-access/comunicacion-baja-resumen-diario.service';
import { ComunicacionBajaResponse, ResumenDiarioResponse } from '../../models/comunicacion-baja-resumen-diario-response.model';
import { MdDetalleComunicacionBajaResumenDiarioComponent } from '../md-detalle-comunicacion-baja-resumen-diario/md-detalle-comunicacion-baja-resumen-diario.component';
import { ImpresionesComercialService } from '../../../../shared/data-access/impresiones-comercial.service';
import { ComunicacionBajaResumenDiarioFunciones, opcionesComunicacionBajaResumenDiario } from '../../helper/crear-opciones-menu-list';
import { DescargasComercialService } from '../../../../shared/data-access/descargas-comercial.service';

@Component({
  selector: 'app-data-comunicacion-baja-y-resumen-diario',
  imports: [TableAdvanceOptimizadaComponent, DropdownMenuComponent],
  template: `
    <div>
        <app-table-advance-optimizada [columns]="tableHeader()" [rows]="dataList()" [titleTabla]="titleTabla()" [withDetails]="true" [withFiltro]="true"
            [identifier]="[titleTabla().toLowerCase() == 'resumen diario' ? 'idres': 'idbaj']" [altoContainer]="altoContainer()">
            <ng-template #customActions let-row>
                <app-dropdown-menu [options]="optionsDropdown(row)" />
            </ng-template>
        </app-table-advance-optimizada>
    </div>
  `
})

export class DataComunicacionBajaResumenDiarioComponent {

  private comunicacionBajaYResumenDiarioService = inject(ComunicacionBajaResumenDiarioService)

  private readonly modalService = inject(NgbModal)
  private readonly descargasComercialService = inject(DescargasComercialService)
  private readonly impresionesComercialService = inject(ImpresionesComercialService)
  private readonly toast = inject(ToastService)

  dataList = input<ComunicacionBajaResponse[] | ResumenDiarioResponse[]>([])
  tableHeader = input<TableData[]>([])

  titleTabla = input<string>('')
  altoContainer = input<number>(250)

  isResumen = input<boolean>(false)

  optionsDropdown = (row: ComunicacionBajaResponse | ResumenDiarioResponse) => {
    const funciones: ComunicacionBajaResumenDiarioFunciones = {
      imprimir: (r) => this.printPDF(r),
      descargarXML: (r) => this.downloadArchivo(r, 1),
      descargarCDR: (r) => this.downloadArchivo(r, 2),
      detalleDocumento: (r) => this.detalleDocumento(r)
    }
    return opcionesComunicacionBajaResumenDiario(row, funciones, this.isResumen())
  }

  printPDF(row: any) {
    if (this.isResumen()) {
      this.impresionesComercialService.printDetalleResumenDiarioPDF(row.idres)
    }
  }

  downloadArchivo(row: any, type: number) {
    if (type == 1) {
      if (this.isResumen()) {
        this.descargasComercialService.downloadXMLZipPorDocumento(799, row.idres, `Comprobante_XML.zip`)
      } else {
        this.descargasComercialService.downloadXMLZipPorDocumento(801, row.idbaj, `Comprobante_XML.zip`)
      }
    } else {
      if (this.isResumen()) {
        this.descargasComercialService.downloadCDRZipPorDocumento(799, row.idres, `Comprobante_CDR.zip`)
      } else {
        this.descargasComercialService.downloadCDRZipPorDocumento(801, row.idbaj, `Comprobante_CDR.zip`)
      }
    }
  }

  detalleDocumento(row: any) {
    const service$ = this.isResumen()
      ? this.comunicacionBajaYResumenDiarioService.findResumenDiarioDetalle(row.idres)
      : this.comunicacionBajaYResumenDiarioService.findComunicacionBajaDetalle(row.idbaj)

    service$.subscribe({
      next: (res) => {
        const _modal = this.modalService.open(MdDetalleComunicacionBajaResumenDiarioComponent, configModal('lg'))
        _modal.componentInstance.isResumen.set(this.isResumen())
        _modal.componentInstance.dataList.set(res.detalle)
      },
      error: () => { this.toast.warning('Advertencia', 'No se encontraron resultados.') }
    })
  }
}
