import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { RecursosService } from '@shared/data-access/recursos.service';
import { MdGenericoComponent, ButtonComponent, InputComponent, handleEmptyResult, ToastService, TableUltimateComponent, TableData, TableAdvanceComponent } from "ng-components-tsi";
import { NotificacionService } from 'notifications/data-access/notificacion.service';
import { NotificacionSocketIO } from 'notifications/models/notificacion-socketio.model';
import { datatableNotificacionesSocket } from 'notifications/utils/datatable';

@Component({
  selector: 'app-md-list-notificaciones',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, TableUltimateComponent],
  templateUrl: './md-list-notificaciones.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class MdListNotificacionesComponent {

  private readonly recursos = inject(RecursosService)
  private service = inject(NotificacionService)
  private readonly toast = inject(ToastService)

  tableItem = viewChild<TemplateRef<any>>('tableItem')

  wlabel = 100
  padding = 'pb-2'

  fdesde: string = this.recursos.getFechaActual()
  fhasta: string = this.recursos.getFechaActual()

  dataList = signal<NotificacionSocketIO[]>([])
  haveData = computed(() => this.dataList().length > 0)
  header = signal<TableData[]>(datatableNotificacionesSocket)

  rowClassFn = (row: NotificacionSocketIO) => ''
  
  constructor(){
    effect(() => {
      if(this.tableItem()) {
        this.header.update(h => h.map( item => ({...item, template: item.fieldname == 'mensaje' ? this.tableItem() : null})))
      }
    })
  }

  ngOnInit() {
    this.search()
  }

  search = () => {
    this.service.findAll(false, this.fdesde, this.fhasta, 100).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }
}
