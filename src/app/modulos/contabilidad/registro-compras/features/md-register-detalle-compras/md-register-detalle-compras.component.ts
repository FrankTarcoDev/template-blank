import { Component, computed, inject, input, signal } from '@angular/core';
import { MdGenericoComponent, AlertaComponent, DobleInputComponent, InputComponent } from "ng-components-tsi";
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { DetalleRegistroCompras } from '@contabilidad/registro-compras/models/registro-compras-request';
import { ContabilidadStore } from '@contabilidad/shared/store/contabilidad.store';
import { ContabilidadFacade } from '@contabilidad/shared/facade/contabilidad.facade';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { TProyectos } from '@contabilidad/configuracion/proyectos/models/TProyectos.model';
import { InventarioSesion, SesionService } from 'core-tsi';
import { getFirstItem } from 'shared-tsi';

@Component({
  selector: 'app-md-register-detalle-compras',
  imports: [MdGenericoComponent, AlertaComponent, DobleInputComponent, DobleInputBuscarComponent, InputComponent],
  templateUrl: './md-register-detalle-compras.component.html',
  styles: ``,
  providers:[ContabilidadStore, ContabilidadFacade]
})
export class MdRegisterDetalleComprasComponent {
  private readonly sesion = inject(SesionService)
  readonly store = inject(ContabilidadStore)
  readonly facade = inject(ContabilidadFacade)

  update = signal<boolean>(false)
  title = computed(() => this.update() ? 'Modificar registro' : 'Nuevo registro')

  textAlerta = `El artículo que se desea registrar debe tener configurada la clase 60, ya que esta es necesaria para que el sistema pueda asignar la cuenta de gasto correspondiente.`

  wlabel = 100
  padding = 'pb-1'

  sender: DetalleRegistroCompras = {}

  readonly = input<boolean>(false)
  resources = input<{cuentas: PlanCuentas[], ccostos:CentroCostoResponse[], proyectos:TProyectos[]}>()
  lstInventarios = this.sesion.getInventarios() ?? []

  ngOnInit() {
    const def = this.lstInventarios.find(i => i.swdefaul == 'S' )
    const result = def ?? getFirstItem<InventarioSesion>(this.lstInventarios)
    this.sender.tipinv = result?.tipinv
  }

}
