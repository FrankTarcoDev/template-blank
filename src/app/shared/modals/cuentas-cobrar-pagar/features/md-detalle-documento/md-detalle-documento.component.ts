import { Component, inject, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { AlertService, CalcularTotales, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableUltimateComponent } from 'ng-components-tsi';
import { allMeses } from 'shared-tsi';
import { CabeceraDocumentoDataSender } from '../../models/datasender';
import { LibroContableService } from '../../../../../modulos/contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { MontosCalcularCxcComponent } from '../../../../utils/montos-calcular-cxc/montos-calcular-cxc.component';
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';
import { CabeceraPlanilla, DetalleCuentaCobrar, DetalleCuentaPagar, DetalleDeposito } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { datatableRegistroDetalleCxc, datatableRegistroDetalleCxp, datatableRegistroDetalleOperacion } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-registros';
import { keyCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';

@Component({
  selector: 'app-md-detalle-documento',
  imports: [MdGenericoComponent, NavTabsComponent, TabItemComponent, TableUltimateComponent, MontosCalcularCxcComponent, InputComponent],
  templateUrl: './md-detalle-documento.component.html'
})

export class MdDetalleDocumentoComponent {
  private readonly sesion = inject(SesionService)
  private readonly libroContableService = inject(LibroContableService)
  private readonly planillaService = inject(PlanillaCxpService)
  private alertService = inject(AlertService)

  planilla: keyCxp
  padding = 'pb-2'
  wlabel = 100

  mesesList = allMeses
  monedasList = this.sesion.getMonedas().filter(m => m.codmon != 'EUR')
  librosList = signal<any[]>([])

  dataSender = signal<CabeceraDocumentoDataSender>({})

  activeTab = signal<number>(1)
  dataTab = signal<any>({
    cxc: { title: 'Cuentas por cobrar', active: 1 },
    cxp: { title: 'Cuentas por pagar', active: 2 },
    operacion: { title: 'Operaciones', active: 3 }
  })

  dataCobrar = signal<DetalleCuentaCobrar[]>([])
  dataPagar = signal<DetalleCuentaPagar[]>([])
  dataOperacion = signal<DetalleDeposito[]>([])

  tableHeaderCxc = datatableRegistroDetalleCxc
  tableHeaderCxp = datatableRegistroDetalleCxp
  tableHeaderOpera = datatableRegistroDetalleOperacion.map(col =>
    col.fieldname == 'tipdep' ? { ...col, fieldname: 'despag' } : col
  )

  dataCalculo = signal<CalcularTotales[]>([])

  ngOnInit(): void {
    this.getPlanilla()
    this.obtenerLibros()
  }

  getPlanilla() {
    const { libro, periodo, mes, secuencia } = this.dataSender()
    this.planillaService.findByPlanilla({ libro, periodo, mes, secuencia }, this.planilla).subscribe({
      next: (res) => {
        const { doc_cliente, depositos, doc_proveedor, cabecera } = res
        this.dataCobrar.set(doc_cliente)
        this.dataPagar.set(doc_proveedor)
        this.dataOperacion.set(depositos)
        this.aplicarPlanilla(cabecera)
        this.crearDataCalcular(res.totales)
      },
      error: (err) => {
        this.alertService.showErrorAlert(err.error)
      }
    })
  }

  obtenerLibros() {
    this.libroContableService.findAll().subscribe({
      next: (data) => {
        this.librosList.set(data)
      },
      error: (err) => {
        this.librosList.set([])
      }
    })
  }

  aplicarPlanilla(cabecera: CabeceraPlanilla) {
    const { concep, femisi, libro, periodo, mes, tipmon, secuencia, situac, numcaja } = cabecera
    this.dataSender().concep = concep
    this.dataSender().femisi = femisi
    this.dataSender().libro = libro
    this.dataSender().mes = mes
    this.dataSender().moneda = tipmon
    this.dataSender().asiento = secuencia
    this.dataSender().periodo = periodo
    this.dataSender().situac = situac
    this.dataSender().doccaja = numcaja

    const mesFormateado = String(mes).padStart(2, '0')
    this.dataSender().planilla = `${libro}-${periodo}-${mesFormateado}-${secuencia}`
  }

  crearDataCalcular(data?: any) {
    if (data) {
      const { totdoc_prov_me, totdoc_prov_mn } = data
      const result: CalcularTotales[] = [
        { title: 'Total por pagar ME:', value: totdoc_prov_me },
        { title: 'Total por pagar MN:', value: totdoc_prov_mn },
      ]
      this.dataCalculo.set(result)
      return
    }
  }
}
