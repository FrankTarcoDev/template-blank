import { Component, effect, ElementRef, inject, input, model, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { ListModalService } from '../../../../data-access/list-modal.service';
import { Cobradores, Direcciones, Transportista, Vehiculo } from '../../../../models/general/recursos.model';
import { fadeInOut } from '../../../../../directivas/animaciones/fade-animation';
import { PlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent, CheckBoxComponent, DropdownOption } from 'ng-components-tsi';
import { beep } from 'shared-tsi';
import { TProyectos } from '@contabilidad/configuracion/proyectos/models/TProyectos.model';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { SubcentroCosto } from '@archivos/subcentro-costo/models/subcentro-costo.model';
import { CuentaAlternativa } from '@archivos/plan-cuentas/models/plan-cuentas-detalle';
import { FlujoCaja } from '@configuracion/flujo-caja/models/flujo-caja.model';
import { UnidadNegocio } from '@configuracion/unidad-negocio/models/unidad-negocio.model';
import { Contacto } from '@archivos/contacto/models/contacto.model';

@Component({
  selector: 'app-doble-input-buscar',
  imports: [FormsModule, NgClass, CheckBoxComponent, ButtonComponent, NgbDropdownModule],
  templateUrl: './doble-input-buscar.component.html',
  styleUrl: './doble-input-buscar.component.scss',
  animations: [fadeInOut]
})
export class DobleInputBuscarComponent {
  private ayudaModal = inject(ListModalService)

  trigger = model<string>(null)
  oneinput = input<boolean>(false)
  viewInput = input<'cod' | 'descri'>('descri')
  wlabel = input<number>(0)
  label = input<string>('')
  withBuscar = input<boolean>(false)
  withBuscar2 = input<boolean>(false)
  isRequired = input<boolean>(false)
  tipoInput2 = input<number>(1)
  lista = input<any[]>([])
  auxiliarData = input<any>()
  keyCodigo = input<string>('')
  keyDescri = input<string>('')
  joinInfo = input<boolean>(false)
  isVertical = input<boolean>(false)
  withTodos = input<boolean>(true)
  withCheckTodos = input<boolean>(false)
  valuecod = model<any>()
  valuedes = model<any>()
  changeInput = output<void>()
  placeHolder = input<string>('')
  position = input<'start' | 'center' | 'end'>('start')

  type = input<'cliente' | 'proveedor' | 'interlocutor' | 'transportista' | 'direcciones' |
    'articulo' | 'etiqueta' | 'cuenta' | 'cobradores' | 'vehiculo' | 'proyecto' | 'centro-costo' | 'subccosto' |
    'cta-alternativa' | 'personal' | 'afecto' | 'clase' | 'flujo_caja' | 'unidad_negocio' | 'generico' | 'almacen' |
    'moneda' | 'condPagoProv' | 'condPagoCli' | 'vendedores' | 'documentos' | 'sucursales' | 'documentos_cobranza' |
    'lugemi' | 'clase_02_mercaderia' | 'clase_03_mercaderia' | 'tipo_inventario' | 'unidades_medida' | 'titulos_lista' |
    'tipos_cliente' | 'departamentos' | 'clase_05_mercaderia' | 'tipos_cuenta_bancaria' | 'entidades_financieras'
    | 'almacenDestino' | 'grupo_economico' | 'contacto' | 'codigos_clases' | 'letra'>('cliente')

  disabled = model<boolean>()
  allDisabled = model<boolean>()
  withDetails = input<boolean>(false)
  withEvaluar = input<boolean>(false)

  withDetalleValues = ['cliente', 'proveedor', 'interlocutor', 'articulo', 'etiqueta', 'cuenta', 'centro-costo', 'clase', 'contacto', 'codigos_clases', 'direcciones', 'letra']

  ejecutandoBusqueda = signal(false)

  emitirAdicionalData = output<any>()

  activeFocus = input<boolean>(true)

  customBorderColor = input<string>('')
  customBoxShadow = input<string>('')
  customTransition = input<string>('')

  maxLength = input<number>(null)
  invalidInput = model<boolean>(false)

  dropOptions = input<DropdownOption[]>([])
  inputWidth = input<number>(null)

  inputBuscar = viewChild<ElementRef<HTMLInputElement>>('inputBuscar');
  focusInput() {
    this.inputBuscar()?.nativeElement?.focus();
  }


  emitirChange() {
    this.changeInput.emit()
  }

  constructor() {
    effect(() => {
      if (this.invalidInput()) beep()
    })
  }

  private triggerEffects = effect(() => {
    const code = this.trigger()
    if(code) {
      this.searchTrigger(code)
      this.trigger.set(null)
    }
  })

  funcionesPorTipo = {
    'generico': (filtro: any, isCodigo: boolean, data?: any[]) => this.ayudaModal.openModalGenerico(filtro, isCodigo, data),
    'cliente': (filtro: any, isCodigo: boolean, data?: any[]) => this.ayudaModal.openModalCliente(filtro, isCodigo),
    'interlocutor': (filtro: any, isCodigo: boolean, data?: any[]) => this.ayudaModal.openModalInterlocutor(filtro, isCodigo),
    'proveedor': (filtro: any, isCodigo: boolean, data?: any[]) => this.ayudaModal.openModalProveedor(filtro, isCodigo),
    'transportista': (filtro: any, isCodigo: boolean, data: Transportista[]) => this.ayudaModal.openModalTransportista(filtro, isCodigo, data),
    'direcciones': (filtro: any, isCodigo: boolean, data: Direcciones[]) => this.ayudaModal.openModalDirecciones(filtro, isCodigo, data),
    'cuenta': (filtro: any, isCodigo: boolean, data: PlanCuentas[]) => this.ayudaModal.openModalPCuentas(filtro, isCodigo, data),
    'proyecto': (filtro: any, isCodigo: boolean, data: TProyectos[]) => this.ayudaModal.openModalProyectos(filtro, isCodigo, data),
    'centro-costo': (filtro: any, isCodigo: boolean, data: CentroCostoResponse[]) => this.ayudaModal.openModalCentroCostos(filtro, isCodigo, data),
    'subccosto': (filtro: any, isCodigo: boolean, data: SubcentroCosto[]) => this.ayudaModal.openModalSubCentroCostos(filtro, isCodigo, data),
    'cobradores': (filtro: any, isCodigo: boolean, data: Cobradores[]) => this.ayudaModal.openModalCobradores(filtro, isCodigo, data),
    'vehiculo': (filtro: any, isCodigo: boolean, data: Vehiculo[]) => this.ayudaModal.openModalVehiculo(filtro, isCodigo, data),
    'personal': (filtro: any, isCodigo: boolean, data: any[]) => this.ayudaModal.openModalPersonal(filtro, isCodigo, data),
    'cta-alternativa': (filtro: any, isCodigo: boolean, data: CuentaAlternativa[]) => this.ayudaModal.openModalCuentaAlternativa(filtro, isCodigo, data),
    'afecto': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalAfectoIGV(filtro, isCodigo),
    'flujo_caja': (filtro: any, isCodigo: boolean, data: FlujoCaja[]) => this.ayudaModal.openModalFlujoCaja(filtro, isCodigo, data),
    'unidad_negocio': (filtro: any, isCodigo: boolean, data: UnidadNegocio[]) => this.ayudaModal.openModalUnidadNegocio(filtro, isCodigo, data),
    'almacen': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalAlmacen(filtro, isCodigo),
    'vendedores': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalVendedores(filtro, isCodigo),
    'tipo_inventario': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalInventarios(filtro, isCodigo),
    'unidades_medida': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalUnidadesMedida(filtro, isCodigo),
    'titulos_lista': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalTituloLista(filtro, isCodigo),
    'condPagoCli': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalCondicionPagoCliente(filtro, isCodigo),
    'tipos_cliente': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalTiposCliente(filtro, isCodigo),
    'clases_02_mercaderia': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalClasesMercaderia(filtro, 2, isCodigo),
    'clases_03_mercaderia': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalClasesMercaderia(filtro, 3, isCodigo),
    'clases_05_mercaderia': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalClasesMercaderia(filtro, 5, isCodigo),
    'entidades_financieras': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalEntidadesFinancieras(filtro, isCodigo),
    'tipos_cuenta_bancaria': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalTipoCuentasEntidadFinanciera(filtro, isCodigo),
    'documentos_cobranza': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalDocumentosCobranza(filtro, isCodigo),
    'documentos': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalTiposDocumentos(filtro, isCodigo),
    'almacenDestino': () => this.ayudaModal.openModalAlmacenDestino(),
    'grupo_economico': (filtro: any, isCodigo: boolean) => this.ayudaModal.openModalGrupoEconomico(filtro, isCodigo),
    'contacto': (filtro: any, isCodigo: boolean, data?: Contacto[]) => this.ayudaModal.openModalContactos(filtro, isCodigo, data),
    //'articulo':(filtro:any,tipinv:number,codalm:number,codmon:string,femisi:string,tipcam:number,incigv:boolean, isCodigo:boolean,data?:any[])=> this.ayudaModal.openModalArticulo(filtro, tipinv,codalm,codmon,femisi,tipcam,incigv,isCodigo)
  }

  async searchTrigger (value:any) {
    const evaluar = this.withDetalleValues.includes(this.type()) && this.withDetails()
    const fetch = evaluar ? this.retornarFuncionWithDetails(value, true) : this.retornarFuncion(value, true)
    const { codigo, descri, data } = await fetch
    this.valuecod.set(codigo)
    this.valuedes.set(descri)
    this.disabled.set(true)
    if (evaluar || this.withEvaluar()) this.emitirAdicionalData.emit(data)
  }

  async buscar(isCodigo?: boolean, value?:any) {
    if (this.ejecutandoBusqueda()) return
    this.ejecutandoBusqueda.set(true)

    if (this.disabled()) {
      this.disabled.set(false)
      this.valuecod.set('')
      this.valuedes.set('')
      this.ejecutandoBusqueda.set(false)
      return
    }

    const code = value ?? this.valuecod()
    const filtro = isCodigo ? code : (this.valuedes() ?? '').toLowerCase()
    try {
      const evaluar = this.withDetalleValues.includes(this.type()) && this.withDetails()
      const peticionService = evaluar ? this.retornarFuncionWithDetails(filtro, isCodigo) : this.retornarFuncion(filtro, isCodigo)

      const { codigo, descri, data } = await peticionService

      this.valuecod.set(codigo)
      this.valuedes.set(descri)
      this.disabled.set(true)
      if (evaluar || this.withEvaluar()) this.emitirAdicionalData.emit(data)
    } catch {
      this.ejecutandoBusqueda.set(false)
    } finally {
      this.ejecutandoBusqueda.set(false)
    }
  }

  retornarFuncionWithDetails = (filtro: any, isCodigo: boolean) => {
    const auxData = this.auxiliarData()
    const activosCliente = !auxData ? true : auxData.soloActivos
    const soloActivos = (auxData && auxData.soloActivos != null) ? auxData.soloActivos : true
    const simpleSearch = (auxData && auxData.simpleSearch != null) ? auxData.simpleSearch : false
    const isMaterial = (auxData && auxData.isMaterial != null) ? auxData.isMaterial : false
    if (this.type() == 'cuenta') return this.ayudaModal.openModalPCuentas(filtro, isCodigo, this.lista(), true)
    if (this.type() == 'proyecto') return this.ayudaModal.openModalProyectos(filtro, isCodigo, this.lista(), true)
    if (this.type() == 'centro-costo') return this.ayudaModal.openModalCentroCostos(filtro, isCodigo, this.lista(), true)
    if (this.type() == 'contacto') return this.ayudaModal.openModalContactos(filtro, isCodigo, this.lista(), true)
    if (this.type() == 'cliente') return this.ayudaModal.openModalCliente(filtro, isCodigo, true, activosCliente)
    if (this.type() == 'interlocutor') return this.ayudaModal.openModalInterlocutor(filtro, isCodigo, true)
    if (this.type() == 'proveedor') return this.ayudaModal.openModalProveedor(filtro, isCodigo, true, activosCliente)
    if (this.type() == 'articulo') return this.ayudaModal.openModalArticulo(filtro, this.auxiliarData().tipinv, this.auxiliarData().codalm, this.auxiliarData().codmon,
      this.auxiliarData().femisi, this.auxiliarData().tipcam, this.auxiliarData().incigv, this.auxiliarData().codtit, this.auxiliarData().codpro, isCodigo, true, soloActivos, simpleSearch, isMaterial)
    if (this.type() == 'etiqueta') return this.ayudaModal.openModalEtiqueta(filtro, this.auxiliarData().tipinv, this.auxiliarData().codart, this.auxiliarData().codtit, this.auxiliarData().codalm, true, this.auxiliarData().detalle, this.auxiliarData().keyDocumento)
    if (this.type() == 'direcciones') return this.ayudaModal.openModalDirecciones(filtro, isCodigo, this.lista(), true)
    if (this.type() == 'letra') return this.ayudaModal.buscarLetra(this.auxiliarData().docume)
    return null
  }

  retornarFuncion = (filtro: any, isCodigo: boolean) => {
    const auxData = this.auxiliarData()
    const soloActivos = (auxData && auxData.soloActivos != null) ? auxData.soloActivos : true
    const simpleSearch = (auxData && auxData.simpleSearch != null) ? auxData.simpleSearch : false
    const isMaterial = (auxData && auxData.isMaterial != null) ? auxData.isMaterial : false

    if (this.type() == 'articulo') return this.ayudaModal.openModalArticulo(filtro, this.auxiliarData().tipinv, this.auxiliarData().codalm, this.auxiliarData().codmon,
      this.auxiliarData().femisi, this.auxiliarData().tipcam, this.auxiliarData().incigv, this.auxiliarData().codtit, this.auxiliarData().codpro, isCodigo, false, soloActivos, simpleSearch, isMaterial)
    if (this.type() == 'etiqueta') return this.ayudaModal.openModalEtiqueta(filtro, this.auxiliarData().tipinv, this.auxiliarData().codart, this.auxiliarData().codtit, this.auxiliarData().codalm)
    if (this.type() == 'clase') return this.ayudaModal.openModalCodigoClase(this.auxiliarData().tipdoc, this.auxiliarData().clase)
    if (this.type() == 'codigos_clases') return this.ayudaModal.openModalCodigosClases(this.auxiliarData().tipinv, this.auxiliarData().clase, this.auxiliarData().descodigo)
    return this.funcionesPorTipo[this.type()](filtro, isCodigo, this.lista())
  }
}