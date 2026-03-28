import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { keyCxc, keyDetalle, mapTitleCargaRapida, titleMap } from '@cuentas-cobrar/planilla-shared/ui/utils/constantes';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { datatableConsultaRapidaCxC, datatableConsultaRapidaNuevoBanco, datatableConsultaRenovacion } from '@shared/modals/cuentas-cobrar-pagar/utils/datatable';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ButtonComponent, DobleInputComponent, InputComponent, MdGenericoComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { CargaRapidaService } from './data-access/carga-rapida.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { map, Observable } from 'rxjs';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';
import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { validaArray } from 'shared-tsi';
import { fieldConfigCargaRapida } from './utils/configuracion';
import { NgTemplateOutlet } from '@angular/common';
import { InputConfig } from './models/input-config';

@Component({
  selector: 'app-md-carga-rapida',
  imports: [MdGenericoComponent,DobleInputBuscarComponent,DobleInputComponent,InputComponent,ButtonComponent,TableAdvanceComponent,NgTemplateOutlet],
  templateUrl: './md-carga-rapida.component.html',
  styleUrl: './md-carga-rapida.component.scss',
  animations:[fadeInOut]
})
export class MdCargaRapidaComponent {
  private cargaRapidaService = inject(CargaRapidaService)
  private recursos = inject(RecursosCuentaCobrarPagarService)
  private activeModal = inject(NgbActiveModal)
  private toast = inject(ToastService)
  keyDocumento = signal<keyCxc | PlanillaBancoTipo>(null)
  keyDetalle = signal<keyDetalle>(null)
  detalleNumintList = signal<Set<number>>(new Set())
  title = computed(() => `${titleMap[this.keyDocumento()]}${mapTitleCargaRapida[this.keyDetalle()]}` )
  fieldConfig = computed<InputConfig[]>(() => fieldConfigCargaRapida[this.keyDetalle()])
  rxDocumentoCobranza = rxResource({
    loader:() =>  this.recursos.getDocumentosCobranza(60,0)
  })
  documentosList = computed(() => this.rxDocumentoCobranza.value() ?? [])
  wlabel = signal<number>(100);
  codcli:string;
  disabledCliente:boolean = false
  tipdoc: number = 5
  numdoc:string = '';
  dataList = signal<any[]>([])
  tableHeader = {
    [keyDetalle.CXC]:datatableConsultaRapidaCxC,
    [keyDetalle.CXP]: datatableConsultaRapidaCxC,
    [keyDetalle.DOC_BANCO]: datatableConsultaRapidaNuevoBanco,
    [keyDetalle.DOC_BANCO_VARIOS]: datatableConsultaRapidaNuevoBanco,
    [keyDetalle.DOC_RENOVACION]: datatableConsultaRenovacion
  }
  selectedItems = signal<any[]>([])
  cabeceraPlanilla:CabeceraPlanilla
  hasCheckbox = computed(() => !new Set([keyDetalle.DOC_RENOVACION]).has(this.keyDetalle()))
  private readonly buscarHandlers: Readonly<Partial<Record<keyDetalle, () => Observable<unknown>>>> = {
    [keyDetalle.CXC]: () =>
      this.cargaRapidaService.findDocsDcta100(Number(this.tipdoc), this.numdoc),

    [keyDetalle.CXP]: () =>
      this.cargaRapidaService.findDocsProv100(this.codcli, Number(this.tipdoc), this.numdoc),

    [keyDetalle.DOC_BANCO]: () =>
      this.cargaRapidaService.findDocsPendientesOperacion(
        Number(this.tipdoc),
        this.numdoc,
        this.cabeceraPlanilla.fecha,
        this.cabeceraPlanilla.moneda,
        this.keyDocumento() as PlanillaBancoTipo
      ),

    [keyDetalle.DOC_BANCO_VARIOS]: () =>
      this.cargaRapidaService.findDocsPendientesInterlocutor(
        this.codcli,
        Number(this.tipdoc),
        this.cabeceraPlanilla.fecha,
        this.cabeceraPlanilla.moneda,
        this.keyDocumento() as PlanillaBancoTipo
      ),
    [keyDetalle.DOC_RENOVACION]: () =>
      this.cargaRapidaService.findDocsPendientesInterlocutor(
        this.codcli,
        Number(this.tipdoc),
        this.cabeceraPlanilla.fecha,
        this.cabeceraPlanilla.moneda,
        this.keyDocumento() as PlanillaBancoTipo
      )
  };

  onBuscar(): void {
    if(!this.disabledCliente){
      this.toast.warning('Advertencia', 'Debe ingresar un interlocutor para realizar la búsqueda')
      return;
    }
    const handler = this.buscarHandlers[this.keyDetalle()];
    if (handler) {
      handler().subscribe({
        next: (response:any) => {
          if(validaArray(response)) {
            this.dataList.set(response);
          } else {
            this.dataList.set([response]);
          }
          const detalleSet = this.detalleNumintList();
          const filteredDataList = this.dataList().filter(item => !detalleSet.has(Number(item.numint ?? 0)));
          this.dataList.set(filteredDataList);
          if(this.keyDetalle() != keyDetalle.DOC_RENOVACION) {
          this.selectedItems.set(filteredDataList.map(item => JSON.stringify(item)));
          }
        },
        error: (err) => {
          this.dataList.set([]);
          this.selectedItems.set([]);
          this.toast.warning('Advertencia', 'No se encontraron resultados');
        }
      });
    }
  }
  onContinuar() {
    if(this.selectedItems().length == 0) {
      this.toast.warning('Advertencia', 'Debe seleccionar al menos un documento para continuar')
      return;
    }
    const selected = this.selectedItems().map(item => JSON.parse(item))
    this.activeModal.close(selected)
  }
  onReset(event:boolean) {
    if(!event){
      this.dataList.set([]);
      this.selectedItems.set([]);
    }
  }
  onSelect(event:any) {
    if(this.keyDetalle() == keyDetalle.DOC_RENOVACION) {
      this.selectedItems.set([JSON.stringify(event)]);
    }
  }

}
