import { Component, computed, effect, inject, input, model, signal } from '@angular/core';
import { InputComponent} from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { allMeses, fechaActual, getFirstItem, getValueOfList, ItemGenerico } from 'shared-tsi';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { CabeceraDocumentoService } from '@cuentas-cobrar/planilla-shared/data-access/cabecera-documento.service';
import { CabeceraDocumentoParams } from '@cuentas-cobrar/planilla-shared/models/cabecera-documento-params';
import { CabeceraPlanilla, DisabledList } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { getFecha } from '../utils/funciones';
import { CONFIG_CABECERA_PLANILLA_DEFAULT, keyCxc, mapSituacion, mapTitleCuentasPorCobrar, TIPO_ENVIO_LIST } from '../utils/constantes';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { UnidadNegocioService } from '@configuracion/unidad-negocio/data-access/unidad-negocio.service';
import { EMPTY } from 'rxjs';
import { PlanillaBancoTipo, titleMap } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { NgTemplateOutlet } from '@angular/common';
import { fieldConfigCabecera, hasOperacion } from '../utils/configuracion';
import { RecursosCxcService } from '@cuentas-cobrar/planilla-shared/data-access/recursos-cxc.service';


@Component({
  selector: 'app-cabecera-documento',
  imports: [InputComponent,DobleInputBuscarComponent,NgTemplateOutlet],
  templateUrl: './cabecera-documento.component.html',
  styleUrl: './cabecera-documento.component.scss'
})
export class CabeceraDocumentoComponent {

  private cabeceraDocumentoService = inject(CabeceraDocumentoService)
  private sesionService = inject(SesionService)
  private tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private flujoCajaService = inject(FlujoCajaService)
  private unidadNegocioService = inject(UnidadNegocioService)
  private recursosCxcService = inject(RecursosCxcService)
  keyDocumento = input<keyCxc | PlanillaBancoTipo>(keyCxc.COBRANZA)
  fieldConfigCabecera = computed(() => fieldConfigCabecera[this.keyDocumento()] ?? CONFIG_CABECERA_PLANILLA_DEFAULT)

  params = input<CabeceraDocumentoParams>()
  hasFlujoCaja = input<boolean>(false)
  rxFlujoCaja = rxResource({
    request: () => this.hasFlujoCaja(),
    loader: ({ request }) =>
      request ? this.flujoCajaService.findAll() : EMPTY
  })
  rxUnidadNegocio = rxResource({
    request: () => this.hasFlujoCaja(),
    loader: ({ request }) =>
      request ? this.unidadNegocioService.findAll() : EMPTY
  })
  rxOperacionesDocumentos = rxResource({
    request: () => hasOperacion[this.keyDocumento()] ?? false,
    loader: ({ request }) =>
      request ? this.recursosCxcService.getOperacionesEnviosBancos() : EMPTY
  })
  lstFlujos = computed(() => this.rxFlujoCaja.value() ?? [])
  lstUnidades = computed(() => this.rxUnidadNegocio.value() ?? [])
  lstOperacionesDocumentos = computed(() => this.rxOperacionesDocumentos.value() ?? [])

  tipoEnvioList = TIPO_ENVIO_LIST

  meses = signal<ItemGenerico[]>(allMeses)
  monedas = signal<any[]>(this.sesionService.getMonedas())
  libros = signal<any[]>([])

  nombreTipoDocumento = computed(() => {
    if(this.keyDocumento() in mapTitleCuentasPorCobrar){
      return mapTitleCuentasPorCobrar[this.keyDocumento() as keyCxc]
    }else{
      return titleMap[this.keyDocumento() as PlanillaBancoTipo]
    }
  })

  dataSender = model<CabeceraPlanilla>({})

  dataDisabled = model<DisabledList>({
    dia: false,
    moneda: false
  })

  erroresInput = model<any>({
    concep: false
  })
  isInit: boolean = true
  constructor(){
    effect(() => {
      if(this.lstFlujos().length > 0 && this.lstUnidades().length > 0 && this.isInit){
        this.isInit = false
        const flujoDefault = getValueOfList(this.lstFlujos(), 'S', 'defaul')
        const unidadDefault = getValueOfList(this.lstUnidades(), 'S', 'defaul')
        this.dataSender.update((old) => ({ ...old, ...( flujoDefault && { codflu: flujoDefault.codflu, desflu: flujoDefault.descri, disabledFlujo: true } ), ...( unidadDefault && { coduni: unidadDefault.coduni, desuni: unidadDefault.descri, disabledUnidad: true } ) }))
      }
    })
    effect(() => {
      const operaciones = this.lstOperacionesDocumentos()
      if(!operaciones?.length) return
      const operacionSelected = getFirstItem<any>(operaciones)
      this.dataSender.update((old) => ({ ...old, moneda: operacionSelected.moneda , codcob: operacionSelected.codban }))
    })
  }

  ngOnInit(): void {
    this.updateForParams()
    this.tipoCambioAutomaticoService.obtenerTipoCambio(this.dataSender().fecha, this.dataSender)
    this.obtenerLibros()
  }

  updateForParams() {
    this.dataSender.update((oldata) => {
      const p = this.params()
      const libro = p?.libro != null ? String(p.libro) : ""
      const fecha = p?.fecha ?? fechaActual

      const partesFecha = getFecha(fecha)
 
      const periodo = p?.periodo ?? partesFecha.periodo
      const mes = p?.mes ?? partesFecha.mes
      const dia = p?.dia ?? partesFecha.dia

      return {
        ...oldata,
        libro,
        periodo,
        mes,
        dia,
        fecha
      }
    })
  }

  obtenerLibros() {
    this.cabeceraDocumentoService.findLibros().subscribe({
      next: (data) => {
        this.libros.set(data)
      },
      error: (err) => {
        this.libros.set([])
      }
    })
  }

  getTipoCambio() {
    const { periodo, mes, dia } = this.dataSender()
    if (!periodo || !mes || !dia) return
    const fechaStr = `${periodo}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
    this.dataSender.update((old) => ({ ...old, fecha: fechaStr }))
    this.tipoCambioAutomaticoService.obtenerTipoCambio(fechaStr, this.dataSender);
  }

  asignarSituacion () {
    return mapSituacion[this.dataSender().situac] ?? ''
  }
  onChangeOperacion() {
    const operacion = getValueOfList(this.lstOperacionesDocumentos(), this.dataSender().codcob, 'codban')
    if(operacion){
      this.dataSender.update((old) => ({ ...old, moneda: operacion.moneda }))
    }
  }
}
