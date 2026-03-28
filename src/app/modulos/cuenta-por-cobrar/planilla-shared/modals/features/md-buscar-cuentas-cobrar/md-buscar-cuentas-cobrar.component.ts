import { Component, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { AlertConfirmationService, ButtonComponent, CheckBoxComponent, DobleInputComponent, InputComponent, ListOptionComponent, MdGenericoComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { datatableConsultaPendientesCxC, datatableConsultaPendientesCxP } from '@shared/modals/cuentas-cobrar-pagar/utils/datatable';
import { FACTORES, fechaActual } from 'shared-tsi';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { CuentaPorCobrarService } from '../../data-access/cuenta-por-cobrar.service';
import { SesionService } from 'core-tsi';
import { datatableConsultaPendientesCxPM } from '@cuentas-pagar/planilla/planilla-shared/utils/datatable-modals';
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';

@Component({
  selector: 'app-md-buscar-cuentas-cobrar',
  imports: [MdGenericoComponent, DobleInputBuscarComponent, NgClass, ButtonComponent, CheckBoxComponent, TableAdvanceComponent, DobleInputComponent, InputComponent, ListOptionComponent],
  templateUrl: './md-buscar-cuentas-cobrar.component.html',
  styleUrl: './md-buscar-cuentas-cobrar.component.scss',
  animations:[fadeInOut]
})
export class MdBuscarCuentasCobrarComponent {

  private recursos = inject(RecursosCuentaCobrarPagarService)
  private cuentaPorCobrarService = inject(CuentaPorCobrarService)
  private cuentaPorPagarService = inject(PlanillaCxpService)
  private toast = inject(ToastService)
  private activeModal = inject(NgbActiveModal)
  private sesion = inject(SesionService)
  private alertConfirmationService = inject(AlertConfirmationService)

  padding = signal<string>('pb-1')
  class = signal<string>('col-lg-12 col-md-12')
  wlabel = signal<number>(100);

  currentNumint:number[] = []

  key:'cxc' | 'cxp' | 'pago'= 'cxc'

  mapTitle = {
    'cxc':'Cuenta por cobrar',
    'cxp':'Cuenta por pagar',
    'pago':'Cuenta por pagar - medio de pago'
  }

  mapLabel = {
    'cxc':'Cliente',
    'cxp':'Proveedor',
    'pago':'Proveedor'
  }

  mapTipo = {
    'cxc':'cliente',
    'cxp':'proveedor',
    'pago':'proveedor'
  }

  getTipo = () => {
    return this.mapTipo[this.key] as 'cliente' | 'proveedor'
  }

  rxMediosPago = rxResource({
    loader:() => this.recursos.getMediosPago(true)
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
  desc = signal<boolean>(false)
  fecha = fechaActual
  moneda: string = 'PEN';
  nacionalidad: string = 'AMBOS'

  tableHeader = {
    'cxc':datatableConsultaPendientesCxC,
    'cxp':datatableConsultaPendientesCxP,
    'pago':datatableConsultaPendientesCxPM
  }

  mapKeyDocumentos = {
    'cxc' : 'tipdoc',
    'cxp' : 'codigo',
    'pago' : 'codigo'
  }

  nacionalidadList = [
    { codigo: 'AMBOS', descri: 'Ambos' },
    { codigo: 'N', descri: 'Nacionales' },
    { codigo: 'E', descri: 'Extranjeros' }
  ]

  private isAgenteRetenedor = this.sesion.getFactorByKey(FACTORES.agenteDeRetencion.key)
  isSubccostoSelected = signal<boolean>(false)
  monedaList = this.sesion.getMonedas();

  manejarPeticion () {
    switch (this.key) {
      case 'cxc':
        return this.recursos.getDocumentosCobranza(60,0);
      case 'pago':
        return this.recursos.getMediosPago(true);
      default:
        return this.recursos.getTipoDocumentoForServiceV2('');
    }
  }

  buscar() {
    if(!this.disabledCliente && this.key != 'pago'){
      this.toast.error('Error',`Es obligatorio seleccionar un ${this.mapTipo[this.key]}`)
      return
    }
    const fetch = {
      'cxc':this.cuentaPorCobrarService.findCxcPendientes(this.codcli,this.tipdoc,this.fecha),
      'cxp':this.cuentaPorCobrarService.findCxpPendientes(this.codcli,this.tipdoc,this.fecha),
      'pago':this.cuentaPorPagarService.findCxpPendientesMpago(this.codcli,this.nacionalidad,this.fecha,this.moneda,this.mpago,this.tipdoc),
    }
    fetch[this.key].subscribe({
      next:(res) => {
        const resultFilter = res.filter(item => !this.currentNumint.includes(Number(item.numint)))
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

  async enviar() {
    if(this.selectedItems().length < 1){
      this.toast.error('Error','Debe seleccionar almenos un registro')
      return
    }
    const documentos = this.selectedItems().map(item => ({
      ...JSON.parse(item),
      mediopago: this.mpago
    }));

    if (this.key === 'cxc') {
      const result = await this._handleCxcRetencion(documentos);
      if (result) return;
    }

    if (this.key === 'cxp' || this.key === 'pago') {
      const result = await this._handleCxpRetencion(documentos);
      if (result) return;
    }

    this.activeModal.close(documentos);
  }
  private async _handleCxcRetencion(documentos: any[]) {

    if (this.desc()) return false;

    const first = documentos[0];

    const aplica =
      first.regret == 1 &&
      !this.isAgenteRetenedor &&
      this._totalSaldoSelected > 700;

    if (!aplica) return false;

    const mensaje = `
      <div style="font-size: 1.2rem">
        El cliente es Agente de retención ¿Desea descontar el ${first.tasa} (%)?
      </div>
    `;

    const confirmado = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: mensaje,
      showTextarea: false
    });

    if (!confirmado) return false;

    const itemsConRetencion = this._aplicarSaldosRetencion(documentos);
    this.activeModal.close(itemsConRetencion);

    return true;
  }
  private async _handleCxpRetencion(documentos: any[]) {

    const documentosProcesados = documentos.map(doc => {
      const aplicaRetencion = doc.regret == 3 && doc.swafeccion == 1;

      return {
        ...doc,
        swchkretiene: aplicaRetencion ? 'S' : 'N',
        swchksepaga: aplicaRetencion ? 'S' : 'N'
      };
    });

    const deducibles = documentosProcesados.filter(doc =>
      this.isAgenteRetenedor &&
      doc.tasa &&
      doc.tasa != 0 &&
      doc.swafeccion == 1 &&
      doc.importe == doc.saldo
    );

    if (deducibles.length == 0) {
      this.activeModal.close(documentosProcesados);
      return true;
    }

    const tasa = deducibles[0].tasa;

    const confirmado = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Desea deducir el ${parseFloat(tasa)} (%) de retención al saldo?`,
      showTextarea: false
    });

    if (confirmado) {
      deducibles.forEach(doc => {
        doc.saldo = (doc.saldo * (100 - doc.tasa)) / 100;
      });
    }

    this.activeModal.close(documentosProcesados);
    return true;
  }


  private get _totalSaldoSelected(){
    return this.selectedItems().reduce((acc, item) => {
      const parsedItem = JSON.parse(item);
      return acc + (parsedItem.saldo || 0);
    }, 0);
  }
  private _aplicarSaldosRetencion(items: any[]): any[] {
    return items.map(item => ({
      ...item,
      saldo: item.saldosret > 0 ? item.saldosret : item.saldo,
      saldome: item.saldosretme > 0 ? item.saldosretme : item.saldome,
      saldomn: item.saldosretmn > 0 ? item.saldosretmn : item.saldomn
    }));
  }
  onDescChange(value: boolean) {
    if(value){
      const itemsConRetencion = this._aplicarSaldosRetencion(this.selectedItems().map(item => JSON.parse(item)))
      this.selectedItems.set(itemsConRetencion.map(item => JSON.stringify(item)))
    }
  }
  async onSelectedItemsChange() {
    if (this.key != 'cxp' && this.key != 'pago') return

    const rawSelected = this.selectedItems()
    if (!rawSelected.length) return

    const itemsSelected = this.parseSelectedItems(rawSelected)

    if (this.areAllItemsSelected(itemsSelected)) {
      await this.handleMultipleSelection(itemsSelected)
    } else {
      this.handleSingleSelection(itemsSelected)
    }
  }
  private parseSelectedItems(items: string[]) {
    return items.map(item => JSON.parse(item))
  }

  private areAllItemsSelected(items: any[]) {
    return items.length == this.dataList().length
  }
  private async handleMultipleSelection(itemsSelected: any[]) {
    const documentosEnPlanilla = this.getDocumentosEnPlanilla(itemsSelected)
    if (!documentosEnPlanilla.length) return

    const alertaMsg = this.buildMultipleAlertMessage(documentosEnPlanilla)

    const result = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: alertaMsg,
      showTextarea: false
    })

    if (!result) {
      this.selectedItems.set([])
    }
  }
  private handleSingleSelection(itemsSelected: any[]) {
    const lastItem = itemsSelected.at(-1)
    if (!lastItem || lastItem.swplanilla != 'S') return

    this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `Este documento ya se encuentra en la planilla: ${lastItem.planilla}, se aconseja validar la información.`,
      showTextarea: false,
      mostrarCancelar: false
    })
  }
  private getDocumentosEnPlanilla(items: any[]) {
    return items.filter(item => item.swplanilla == 'S')
  }

  private buildMultipleAlertMessage(documentos: any[]) {
    const documentosMsg = documentos
      .map(doc => `• ${doc.serie} - ${doc.numero}`)
      .join('<br>')

    const planillasMsg = documentos
      .map(doc => `• ${doc.planilla}`)
      .join('<br>')

    const isMultiple = documentos.length > 1

    return isMultiple
      ? `<b>Los siguientes documentos:<br>${documentosMsg}<br>
        ya se encuentran en las planillas:<br>${planillasMsg}<br>
        ¿Desea continuar?</b>`
      : `<b>El siguiente documento:<br>${documentosMsg}<br>
        ya se encuentra en la planilla:<br>${planillasMsg}<br>
        ¿Desea continuar?</b>`
  }

}
