import { Component, computed, inject, signal } from '@angular/core';
import { TableDetalleComponent } from "../../../../ui/tables/table-detalle/table-detalle.component";
import { rxResource } from '@angular/core/rxjs-interop';
import { fadeInOut } from '../../../../../directivas/animaciones/fade-animation';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';


import { ConsultasModalesComercialLogisticaService } from '../../data-access/consultas-modales-comercial-logistica.service';
import { AlertService, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { Anticipo, AnticipoResponse } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';

@Component({
  selector: 'app-md-buscar-anticipos',
  imports: [MdGenericoComponent, TableDetalleComponent],
  templateUrl: './md-buscar-anticipos.component.html',
  styleUrl: './md-buscar-anticipos.component.scss',
  animations:[fadeInOut]
})
export class MdBuscarAnticiposComponent {

  private consultaService = inject(ConsultasModalesComercialLogisticaService)
  private toast = inject(ToastService)
  private alertService = inject(AlertService)
  private modalService = inject(NgbActiveModal)

  title = 'Buscar anticipos'
  codcli:string = ''
  incigv:string = ''
  numintrefs:number[] = []

  selectedItems = signal<number[]>([])

  items = computed(() => this.selectedItems().length)

  rxAnticipoList = rxResource({
    loader:() => this.consultaService.getAnticipos(this.codcli,this.incigv)
  })

  tableHeader: any[] = [
      { caption: '#Interno', fieldname: 'numint', width: 70, visible: true },
      { caption: 'Tip. Doc.', fieldname: 'dtipdoc', width: 70, visible: true },
      { caption: 'Número', fieldname: 'docume', width: 100, visible: true },
      { caption: 'Cod. Cliente', fieldname: 'codcli', width: 100, visible: true },
      { caption: 'F. Emisión', fieldname: 'femisi', tipo:'fecha', width: 70, visible: true },
      { caption: 'Moneda', fieldname: 'tipmon', width: 50, visible: true },
      { caption: 'Saldo', fieldname: 'saldo', width: 100, tipo: 'decimal', visible: true },
      { caption: 'Importe', fieldname: 'importe', width: 100, tipo: 'decimal', visible: true },
      { caption: 'Aplicación', fieldname: 'aplicar', width: 120, tipo: 'input-decimal', pipe: '1.2-2' ,visible: true }
  ]

  filtrarAnticiposUsados(data:AnticipoResponse[]) {
    return data.filter(item => !this.numintrefs.includes(item.numint))
  }

  continuar() {
    if(this.items() == 0){
      this.toast.error('','Para continuar debe seleccionar almenos 1 item')
      return;
    }

    const dataOrigen = this.rxAnticipoList.value() ?? []
    const filtrado = dataOrigen.filter((_item,index) => this.selectedItems().includes(index))

    const validar = filtrado.every(item => {
      if(item.aplicar > item.saldo){
        this.alertService.showErrorAlert(`No se puede aplicar más del valor del anticipo - NumInt :<b>${item.numint}</b>`)
        return false
      }
      return true
    })

    if(!validar) return

    const arrayAnticipos: Anticipo[] = filtrado.map(item => ({
      numint: item.numint,
      tipdoc: item.tipdoc,
      serie: item.serie,
      numdoc: item.numdoc,
      moneda: item.tipmon,
      incigv: item.incigv,
      importe: item.aplicar
    }));

    this.modalService.close(arrayAnticipos)
  }
}
