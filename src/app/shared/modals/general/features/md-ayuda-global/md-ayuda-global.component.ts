import { Component, computed, inject, OnInit, output, signal } from '@angular/core';
import { datatableAlmacen, datatableArticulos, datatableCentroCostos, datatableClasesMercaderia, datatableCliente, datatableCobradores, datatableCodigosClase, datatableCondicionPagoCliente, datatableContactos, datatableCuentasAlternativas, datatabledirecciones, datatableDocumentosCobranza, datatableEntidadesFinancieras, datatableEtiquetas, datatableFlujoCaja, datatableGenerico, datatableLugarEmision, datatableMoneda, datatablePCuentas, datatablePersonal, datatableProveedor, datatableSubCentroCostos, datatableSucursal, datatableTipoCuentasEntidadFinanciera, datatableTipoInventario, datatableTiposAfectacion, datatableTiposCliente, datatableTiposDocumentos, datatableTituloLista, datatableTproyectos, datatabletransportista, datatableUnidadMedida, datatableUnidadNegocio, datatableVehiculo, datatableVendedor } from '../../../../utils/ayuda-global/datatable';
import { AlertConfirmationService, MdGenericoComponent, TableBusquedaComponent } from 'ng-components-tsi';
import { filtroAlmacen, filtroArticulos, filtroCentroCosto, filtroClasesMercaderia, filtroCliente, filtroCobradores, filtroCodigosClase, filtroCondicionPagoCliente, filtroContactos, filtroCuentas, filtroCuentasAlternativas, filtroDirecciones, filtroDocumentosCobranza, filtroEntidadesFinancieras, filtroEtiquetas, filtroFlujoCaja, filtroGenerico, filtroLugarEmision, filtroMoneda, filtroPersonal, filtroProveedor, filtroSubCentroCosto, filtroSucursal, filtroTipoAfectacion, filtroTipoCuentasEntidadFinanciera, filtroTipoInventario, filtroTiposCliente, filtroTiposDocumentos, filtroTituloLista, filtroTransportista, filtroUnidadMedida, filtroUnidadNegocio, filtroVehiculo, filtroVendedor } from '../../../../utils/ayuda-global/filtros-busqueda';

@Component({
  selector: 'app-md-ayuda-global',
  imports: [MdGenericoComponent, TableBusquedaComponent],
  templateUrl: './md-ayuda-global.component.html'
})

export class MdAyudaGlobalComponent implements OnInit {

  private readonly alertConfirmationService = inject(AlertConfirmationService)

  data = signal<any[]>([])
  title = signal<'clientes' | 'interlocutores' | 'proveedores' | 'transportistas' | 'direcciones' | 'artículos' | 'cuentas' |
    'cobradores' | 'vehículos' | 'proyectos' | 'centro de costos' | 'subcentro de costos' | 'cuentas alternativas' | 'personales' | 'afecto IGV' | 'etiquetas'
    | 'códigos de clase' | 'flujo de caja' | 'unidad de negocio' | 'genérico' | 'almacén' | 'moneda' | 'vendedor' | 'sucursal' | 'lugar de emisión' | 'tipo de inventario' | 'unidad de medida'
    | 'título de lista' | 'condición de pago cliente' | 'tipo de cliente' | 'clase de mercadería' | 'entidad financiera' | 'tipo cuenta de entidad financiera' | 'documento cobranza' | 'tipo de documento' | 'grupo económico'
    | 'contactos' |'código de clase'>('clientes')

  tableHeaderList = {
    'clientes': datatableCliente,
    'interlocutores': datatableCliente,
    'proveedores': datatableProveedor,
    'transportistas': datatabletransportista,
    'direcciones': datatabledirecciones,
    'artículos': datatableArticulos,
    'etiquetas': datatableEtiquetas,
    'cuentas': datatablePCuentas,
    'cobradores': datatableCobradores,
    'vehículos': datatableVehiculo,
    'proyectos': datatableTproyectos,
    'centro de costos': datatableCentroCostos,
    'subcentro de costos': datatableSubCentroCostos,
    'cuentas alternativas': datatableCuentasAlternativas,
    'personales': datatablePersonal,
    'afecto IGV': datatableTiposAfectacion,
    'códigos de clase': datatableCodigosClase,
    'flujo de caja': datatableFlujoCaja,
    'unidad de negocio': datatableUnidadNegocio,
    'genérico': datatableGenerico,
    'almacén': datatableAlmacen,
    'moneda': datatableMoneda,
    'vendedor': datatableVendedor,
    'sucursal': datatableSucursal,
    'lugar de emisión': datatableLugarEmision,
    'tipo de inventario': datatableTipoInventario,
    'unidad de medida': datatableUnidadMedida,
    'título de lista': datatableTituloLista,
    'condición de pago cliente': datatableCondicionPagoCliente,
    'tipo de cliente': datatableTiposCliente,
    'clase de mercadería': datatableClasesMercaderia,
    'entidad financiera': datatableEntidadesFinancieras,
    'tipo cuenta de entidad financiera': datatableTipoCuentasEntidadFinanciera,
    'documento cobranza': datatableDocumentosCobranza,
    'tipo de documento': datatableTiposDocumentos,
    'grupo económico': datatableTiposCliente,
    'contactos': datatableContactos,
    'código de clase': datatableCodigosClase
  }

  tableHeader = this.tableHeaderList[this.title()]

  textFilter = signal<string>('')

  emitiendo = output<any>()
  cerrando = output<void>()

  ngOnInit(): void {
    this.tableHeader = this.tableHeaderList[this.title()]
  }

  funcionesFiltro = {
    'clientes': (data, textFilter) => filtroCliente(data, textFilter),
    'interlocutores': (data, textFilter) => filtroCliente(data, textFilter),
    'proveedores': (data, textFilter) => filtroProveedor(data, textFilter),
    'transportistas': (data, textFilter) => filtroTransportista(data, textFilter),
    'direcciones': (data, textFilter) => filtroDirecciones(data, textFilter),
    'artículos': (data, textFilter) => filtroArticulos(data, textFilter),
    'cuentas': (data, textFilter) => filtroCuentas(data, textFilter),
    'cobradores': (data, textFilter) => filtroCobradores(data, textFilter),
    'vehículos': (data, textFilter) => filtroVehiculo(data, textFilter),
    'proyectos': (data, textFilter) => filtroProveedor(data, textFilter),
    'centro de costos': (data, textFilter) => filtroCentroCosto(data, textFilter),
    'subcentro de costos': (data, textFilter) => filtroSubCentroCosto(data, textFilter),
    'cuentas alternativas': (data, textFilter) => filtroCuentasAlternativas(data, textFilter),
    'personales': (data, textFilter) => filtroPersonal(data, textFilter),
    'afecto IGV': (data, textFilter) => filtroTipoAfectacion(data, textFilter),
    'etiquetas': (data, textFilter) => filtroEtiquetas(data, textFilter),
    'códigos de clase': (data, textFilter) => filtroCodigosClase(data, textFilter),
    'flujo de caja': (data, textFilter) => filtroFlujoCaja(data, textFilter),
    'unidad de negocio': (data, textFilter) => filtroUnidadNegocio(data, textFilter),
    'genérico': (data, textFilter) => filtroGenerico(data, textFilter),
    'almacén': (data, textFilter) => filtroAlmacen(data, textFilter),
    'moneda': (data, textFilter) => filtroMoneda(data, textFilter),
    'vendedor': (data, textFilter) => filtroVendedor(data, textFilter),
    'sucursal': (data, textFilter) => filtroSucursal(data, textFilter),
    'lugar de emisión': (data, textFilter) => filtroLugarEmision(data, textFilter),
    'tipo de inventario': (data, textFilter) => filtroTipoInventario(data, textFilter),
    'unidad de medida': (data, textFilter) => filtroUnidadMedida(data, textFilter),
    'título de lista': (data, textFilter) => filtroTituloLista(data, textFilter),
    'condición de pago cliente': (data, textFilter) => filtroCondicionPagoCliente(data, textFilter),
    'tipo de cliente': (data, textFilter) => filtroTiposCliente(data, textFilter),
    'clase de mercadería': (data, textFilter) => filtroClasesMercaderia(data, textFilter),
    'entidad financiera': (data, textFilter) => filtroEntidadesFinancieras(data, textFilter),
    'tipo cuenta de entidad financiera': (data, textFilter) => filtroTipoCuentasEntidadFinanciera(data, textFilter),
    'documento cobranza': (data, textFilter) => filtroDocumentosCobranza(data, textFilter),
    'tipo de documento': (data, textFilter) => filtroTiposDocumentos(data, textFilter),
    'grupo económico': (data, textFilter) => filtroTiposCliente(data, textFilter),
    'contactos': (data, textFilter) => filtroContactos(data, textFilter),
    'código de clase': (data, textFilter) => filtroCodigosClase(data, textFilter)
  }

  filterList = computed(() => {
    const funcion = this.funcionesFiltro[this.title()];
    return funcion(this.data(), this.textFilter());
  })

  async enviarDataTable(event: any) {
    if (this.title() == 'etiquetas' && event?.situac == 'J') {
      const msg = `La etiqueta ${event.ETIQUETA} ya fue registrada en el detalle del documento. <br> <b>¿Desea registrarla nuevamente?</b>`
      const confirm = await this.confirmSelectEtiqueta(msg)
      if (!confirm) {
        return;
      }
    }
    this.emitiendo.emit(event)
  }

  emitirBusqueda(event: string) {
    this.textFilter.set(event.toLowerCase())
  }

  async confirmSelectEtiqueta(msg: string) {
    return await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: msg,
      showTextarea: false
    })
  }

}
