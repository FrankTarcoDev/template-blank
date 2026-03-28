import { ChangeDetectionStrategy, Component, computed, effect, inject, input, model, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { AlertErrorService, InputComponent, ToastService } from 'ng-components-tsi';
import { keyCxp } from '../../utils/constantes';
import { configInputsPlanilla } from '../../utils/configuracion-planilas';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { allMeses, fechaActual, getFirstItem, getValueOfList } from 'shared-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { ActivatedRoute } from '@angular/router';
import { parseLibroPeriodoMes } from '../../helpers/obtener-path';
import { LibroContable } from '@contabilidad/configuracion/libros-contables/models/libro-contable.model';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { PlanillaCxpService } from '../../data-access/planilla-cxp.service';
import { titleRegisterCxP } from '../../helpers/obtener-titulo';
import { EMPTY } from 'rxjs';
import { CabeceraPlanilla } from '../../models/cuenta-cobrar-pagar.request';
import { mapClassEstadoPlanilla, mapEstadoPlanilla, situacionesMap } from '@shared/utils/general/render-table';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { UnidadNegocioService } from '@configuracion/unidad-negocio/data-access/unidad-negocio.service';

@Component({
  selector: 'app-cabecera-documento-planilla',
  imports: [InputComponent, DobleInputBuscarComponent, NgTemplateOutlet],
  templateUrl: './cabecera-documento-planilla.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CabeceraDocumentoPlanillaComponent {

  private readonly tipoCambioService = inject(TipoCambioAutomaticoService)
  private readonly sesion = inject(SesionService)
  private readonly recursosService = inject(RecursosService)
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly planillaCxpService = inject(PlanillaCxpService)
  private readonly flujoCajaService = inject(FlujoCajaService)
  private readonly unidadNegocioService = inject(UnidadNegocioService)

  keyDocumento = input<keyCxp>()
  title = computed(() => titleRegisterCxP(this.keyDocumento()))

  configuraciones = computed(() => configInputsPlanilla[this.keyDocumento() ?? keyCxp.PLANILLA_PAGO])

  widthColOne = signal<number>(140)
  widhtColTwo = signal<number>(window.innerWidth >= 767 ? 120 : 140)
  widthResponsive = signal<boolean>(window.innerWidth >= 992)

  dataSender = model<CabeceraPlanilla>()

  lstMeses = computed(() => allMeses)
  monedaList = this.sesion.getMonedas()

  lstLibros = input<LibroContable[]>([])
  hasCashFlow = input<boolean>(false)
  hasApproveCxP = input<boolean>(false)

  rxAprobaciones = rxResource({
    request: this.hasApproveCxP,
    loader: () => this.hasApproveCxP ? this.planillaCxpService.findAllAprobadores(keyCxp.PLANILLA_PAGO) : EMPTY
  })
  lstAprobaciones = computed(() => this.rxAprobaciones.value() ?? [])

  disabledDay = model<boolean>(false)

  erroresInput = model<any>({
    concepto: false,
    dia: false
  })

  situacionesMap = situacionesMap
  estado = computed(() => mapEstadoPlanilla[this.dataSender()?.situacda] ?? '')
  classEstado = computed(() => mapClassEstadoPlanilla[this.dataSender()?.situacda] ?? '')

  rxFlujoCaja = rxResource({
    request: () => this.hasCashFlow(),
    loader: ({ request }) =>
      request ? this.flujoCajaService.findAll() : EMPTY
  })
  rxUnidadNegocio = rxResource({
    request: () => this.hasCashFlow(),
    loader: ({ request }) =>
      request ? this.unidadNegocioService.findAll() : EMPTY
  })

  lstFlujos = computed(() => this.rxFlujoCaja.value() ?? [])
  lstUnidades = computed(() => this.rxUnidadNegocio.value() ?? [])

  constructor() {
    effect(() => {
      if (this.lstFlujos().length > 0 && this.lstUnidades().length > 0) {
        const flujoDefault = getValueOfList(this.lstFlujos(), 'S', 'defaul')
        const unidadDefault = getValueOfList(this.lstUnidades(), 'S', 'defaul')
        console.log('flujoDefault', flujoDefault)
        this.dataSender.update((old) => ({ ...old, ...(flujoDefault && { codflu: flujoDefault.codflu, desflu: flujoDefault.descri, disabledFlujo: true }), ...(unidadDefault && { coduni: unidadDefault.coduni, desuni: unidadDefault.descri, disabledUnidad: true }) }))
      }
    })
  }

  async ngOnInit() {
    const context = this.activatedRoute.snapshot.queryParamMap.get('context');

    if (context) {
      const data = parseLibroPeriodoMes(context);
      const currentDay = this.recursosService.getDiaActual();

      this.dataSender.update(dataSender => ({
        ...dataSender,
        libro: data.libro,
        periodo: +data.periodo,
        mes: +data.mes,
        dia: currentDay,
        femisi: this.recursosService.getFechaActual()
      }))

      await this.getTipoCambio();
    }
  }

  async getTipoCambio() {
    this.dataSender.update(dataSender => ({ ...dataSender, femisi: this.setFemisiFormat(dataSender) }))
    const tipcam: any = await this.tipoCambioService.obtenerTipoCambioNormal(this.dataSender().femisi, this.dataSender().tipmon)
    this.dataSender.update(dataSender => ({ ...dataSender, tipcam: tipcam }))
  }

  setFemisiFormat(data) {
    return data.periodo + '-' + (data.mes < 10 ? '0' + data.mes : data.mes) + '-' + (data.dia < 10 ? '0' + data.dia : data.dia);
  }
}