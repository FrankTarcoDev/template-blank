import { Component, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { ButtonComponent, CheckBoxComponent, DobleInputComponent, MdGenericoComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '../../../../ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { fadeInOut } from '../../../../../directivas/animaciones/fade-animation';
import { CuentaPorCobrarPagarService } from '../../data-access/cuenta-por-cobrar.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '../../../../data-access/recursos.service';
import { datatableConsultaPendientesCxC, datatableConsultaPendientesCxP } from '../../utils/datatable';
import { RecursosCuentaCobrarPagarService } from '../../data-access/recursos-cuenta-cobrar-pagar.service';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';

@Component({
  selector: 'app-md-buscar-cuentas-cobrar',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, NgClass, ButtonComponent, CheckBoxComponent, TableAdvanceComponent, DobleInputComponent],
  templateUrl: './md-buscar-cuentas-cobrar.component.html',
  styleUrl: './md-buscar-cuentas-cobrar.component.scss',
  animations:[fadeInOut]
})
export class MdBuscarCuentasCobrarComponent {

  private recursosPlanilla = inject(RecursosCuentaCobrarPagarService)
  private readonly tipoDocumentoService = inject(TipoDocumentoService)
  private recursos = inject(RecursosService)
  private service = inject(CuentaPorCobrarPagarService)
  private toast = inject(ToastService)
  private activeModal = inject(NgbActiveModal)
  private readonly medioPagoService = inject(MedioPagoService)

  padding = signal<string>('pb-1')
  class = signal<string>('col-lg-9 col-md-12')
  wlabel = signal<number>(100);

  currentNumint:number[] = []

  key:'cxc' | 'cxp' = 'cxc'

  mapTitle = {
    'cxc':'Cuenta por cobrar',
    'cxp':'Cuenta por pagar'
  }

  mapLabel = {
    'cxc':'Cliente',
    'cxp':'Proveedor'
  }

  mapTipo = {
    'cxc':'cliente',
    'cxp':'proveedor'
  }

  getTipo = () => {
    return this.mapTipo[this.key] as 'cliente' | 'proveedor'
  }

  rxMediosPago = rxResource({
    loader:() => this.medioPagoService.getMediosPago(true)
  })

  rxDocumentoCobranza = rxResource({
    loader:() => this.manejarPeticion()
  })

  medioPagoList = computed(() => this.rxMediosPago.value() ?? [])
  documentosList = computed(() => this.rxDocumentoCobranza.value() ?? [])

  dataList = signal<any[]>([])

  selectedItems = signal<any[]>([])

  codcli:string;
  disabledCliente:boolean = false
  tipdoc:string = '';
  mpago: number;
  desc:boolean = false;
  fecha = this.recursos.getFechaActual()

  tableHeader = {
    'cxc':datatableConsultaPendientesCxC,
    'cxp':datatableConsultaPendientesCxP
  }

  mapKeyDocumentos = {
    'cxc' : 'tipdoc',
    'cxp' : 'codigo'
  }

  manejarPeticion () {
    if(this.key == 'cxc'){
      return this.recursosPlanilla.getDocumentosCobranza(60,0)
    }
    return this.tipoDocumentoService.findAll()
  }

  buscar() {
    if(!this.disabledCliente){
      this.toast.error('Error',`Es obligatorio seleccionar un ${this.mapTipo[this.key]}`)
      return
    }
    const fetch = {
      'cxc':this.service.findCxcPendientes(this.codcli,this.tipdoc,this.fecha),
      'cxp':this.service.findCxpPendientes(this.codcli,this.tipdoc,this.fecha)
    }

    fetch[this.key].subscribe({
      next:(res) => {
        const resultFilter = res.filter(item => !this.currentNumint.includes(item.numint))
        if(resultFilter.length > 0) {
          this.dataList.set(resultFilter)
          return
        }
        this.dataList.set([])
        this.toast.warning('Advertencia','No se encontrarón resultados')
    
      },
      error:() => {
        this.dataList.set([])
        this.toast.warning('Advertencia','No se encontrarón resultados')
      }
    })
  }

  enviar() {
    if(this.selectedItems().length < 1){
      this.toast.error('Error','Debe seleccionar almenos un registro')
      return
    }
    const decodificado = this.selectedItems().map(item => ({...JSON.parse(item),mediopago:this.mpago}))
    this.activeModal.close(decodificado) 
  }

}
