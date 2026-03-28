import { Component, computed, inject, input, signal } from '@angular/core';
import { GuiaRemisionService } from '@comercial/guia-remision/data-access/guia-remision.service';
import { GuiaRemisionFiltro } from '@comercial/guia-remision/models/guia-remision-filtro.model';
import { GuiaRemisionResponse } from '@comercial/guia-remision/models/guia-remision-response.model';
import { datatableGuiaRemision } from '@comercial/guia-remision/utils/datatable';
import { SharedComercialService } from '@comercial/shared/data-access/shared-comercial.service';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { SesionService } from 'core-tsi';
import { ListSituacionesComponent, DobleInputComponent, InputComponent, handleResource, ToastService, ButtonComponent, AlertaComponent, TableAdvanceComponent } from "ng-components-tsi";
import { fechaActual } from 'shared-tsi';

@Component({
  selector: 'app-tab-cliente-guias-remision',
  imports: [ListSituacionesComponent, DobleInputComponent, InputComponent, ButtonComponent, AlertaComponent, TableAdvanceComponent],
  templateUrl: './tab-cliente-guias-remision.component.html',
  styleUrl: './tab-cliente-guias-remision.component.scss'
})
export class TabClienteGuiasRemisionComponent {
  private guiaRemisionService = inject(GuiaRemisionService)

  private sharedComercial = inject(SharedComercialService)
  private sharedComercialLogistica = inject(SharedComercialLogisticaService)
  private recursos = inject(RecursosService)
  private sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  padding = 'pb-2'
  wlabel = 80

  codcli = input<string>('')

  sender = signal<GuiaRemisionFiltro>({
    fdesde: this.recursos.getFechaAnioPasado(),
    fhasta: fechaActual,
    codven: -1,
    codmot: -1,
    estadoSunat: -1,
    codsuc: this.sesion.getSucursalSelected(),
    situac: '',
    limit: 100,
    offset: 0
  })

  dataList = signal<GuiaRemisionResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = datatableGuiaRemision

  rxTipDoc = handleResource(() => this.sharedComercialLogistica.findSituacionByTipDoc(102))
  rxEstadosSunat = handleResource(() => this.sharedComercial.getSunat())
  lstEstadosSunat = computed(() => this.rxEstadosSunat.value() ?? [])

  sucursalesList = this.sesion.getSucursales()
  vendedoresList = this.sesion.getVendedores()
  motivosList = this.sesion.getMotivos(102).filter(m => m.id == 'S')


  findAll() {
    const request = this.sender()
    request.codcli = this.codcli()
    this.guiaRemisionService.findAll(request).subscribe({
      next: (res) => {
        if (res.length < 1) {
          this.dataList.set([])
          this.toast.warning('Advertencia', 'No se encontraron resultados.')
          return
        }
        this.dataList.set(res)
      },
      error: () => {
        this.dataList.set([])
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }

}
