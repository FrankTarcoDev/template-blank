import { Component, computed, inject, signal } from '@angular/core';

import { CommonModule } from '@angular/common';
import { InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableAdvanceComponent } from 'ng-components-tsi';
import { PlanillaCobranzaService } from '@cuentas-cobrar/planilla/cobranza/data-access/planilla-cobranza.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { PlanillaCxcResponse } from '@cuentas-cobrar/planilla-shared/models/planilla-cxc.response';
import { tableHeaderCobrar, tableHeaderOperaciones, tableHeaderPagar } from './utils/datatable';

@Component({
  selector: 'app-md-ver-detalle-cxc',
  imports: [
    MdGenericoComponent,
    NavTabsComponent,
    TabItemComponent,
    TableAdvanceComponent,
    InputComponent,
    CommonModule
  ],
  templateUrl: './md-ver-detalle-cxc.component.html',
  styleUrl: './md-ver-detalle-cxc.component.scss',
})
export class MdVerDetalleCxcComponent {
  private readonly planillaCobranzaService = inject(PlanillaCobranzaService)
  title = 'Detalle de documento';
  wlabel = signal<number>(150);
  activeTab = signal<number>(1);
  cabecera = signal<PlanillaCxcResponse>(null);
  tipoPlanilla = computed(() => `${this.cabecera().libro} - ${this.cabecera().deslibro}`);
  planilla = computed(() =>  `${this.cabecera().libro}-${this.cabecera().periodo}-${String(this.cabecera().mes).padStart(2, '0')}-${this.cabecera().secuencia}` );
  rxResource = rxResource({loader: () => this.planillaCobranzaService.getByPlanilla(this.cabecera().libro, this.cabecera().periodo, this.cabecera().mes, this.cabecera().secuencia)})
  dataPlanillaLiquidacion = computed(() => this.rxResource.value() || null)
  doc_cliente = computed(() => this.dataPlanillaLiquidacion()?.doc_cliente || []);
  doc_proveedor = computed(() => this.dataPlanillaLiquidacion()?.doc_proveedor || []);
  operaciones  = computed(() => this.dataPlanillaLiquidacion()?.depositos || []);
  totales = computed(() => this.dataPlanillaLiquidacion()?.totales || {});
  dataTab = signal<any>({
    cuentasPorCobrar: { title: 'Cuentas por Cobrar', active: 1 },
    cuentasPorPagar: { title: 'Cuentas por Pagar', active: 2 },
    operaciones: { title: 'Operaciones', active: 3 }
  });
  tableHeaderCobrar = tableHeaderCobrar
  tableHeaderPagar = tableHeaderPagar
  tableHeaderOperaciones = tableHeaderOperaciones
}
