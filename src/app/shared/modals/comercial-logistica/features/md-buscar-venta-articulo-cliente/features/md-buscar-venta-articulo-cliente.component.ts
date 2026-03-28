import { Component, inject, signal } from '@angular/core';
import { datatableBuscarVentaArticulo } from '../utils/datatable';
import { ButtonComponent, DobleInputComponent, DropdownMenuComponent, DropdownOption, InputComponent, MdGenericoComponent, TableAdvanceComponent, TableData, ToastService } from 'ng-components-tsi';
import { ConsultasModalesComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/consultas-modales-comercial-logistica.service';
import { SesionService } from 'core-tsi';
import { FORMULARIOS } from 'shared-tsi';
import { VentaArticuloCliente } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';

@Component({
  selector: 'app-md-buscar-venta-articulo-cliente',
  imports: [MdGenericoComponent, DobleInputComponent, InputComponent, ButtonComponent, TableAdvanceComponent, DropdownMenuComponent],
  templateUrl: './md-buscar-venta-articulo-cliente.component.html'
})

export class MdBuscarVentaArticuloClienteComponent {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly toast  = inject(ToastService)

  title = 'Venta de artículo por cliente'
  sender = {
    tipinv: null,
    codart: '',
    desart: '',
    codcli: '',
    razonc: '',
    fdesde: '',
    fhasta: '',
    codsuc: -1
  }

  sucursalList = this.sesion.getSucursales()

  lista = signal<VentaArticuloCliente[]>([])

  grilla = this.sesion.getGrilla(FORMULARIOS.modal_consulta_historial)

  tableHeader: TableData[] = this.grilla ?? datatableBuscarVentaArticulo

  ngOnInit(): void {
    this.getData()
  }

  opcionesDropdown(row: VentaArticuloCliente): DropdownOption[] {
    return [
      {
        icon: 'trazabilidad',
        text: 'Trazabilidad',
        action: () => null
      }
    ]
  }


  getData() {
    const { tipinv, codart, codcli, codsuc, fdesde, fhasta } = this.sender
    this.consultasModalesComercialLogisticaService.getVentaArticuloPorCliente(tipinv, codart, codsuc, fdesde, fhasta, codcli).subscribe({
      next: (res) => {
        this.lista.set(res)
      },
      error: (err) => {
        this.lista.set([])
        this.toast.warning('Advertencia','No hay resultados.')
      }
    })
  }
}
