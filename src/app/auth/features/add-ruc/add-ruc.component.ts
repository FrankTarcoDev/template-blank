import { CommonModule } from '@angular/common';
import { Component, computed, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GestionUsuarioService } from '../../data-access/gestion-usuario.service';

@Component({
  selector: 'app-add-ruc',
  imports: [CommonModule,FormsModule],
  templateUrl: './add-ruc.component.html',
  styleUrl: './add-ruc.component.scss'
})
export class AddRucComponent {

  private dataService = inject(GestionUsuarioService)

  dataList = computed(()=> this.dataService.getFormatData())

  @Output() selectItem = new EventEmitter<any>()

  data = {
    ruc: '',
    empresa: ''
  }

  ngOnInit(){
  }

  guardarRuc(){
    const sender = {...this.data}
    this.dataService.agregarRuc(sender)
    this.data.ruc = ''
    this.data.empresa = ''
  }

  eliminar(ruc:string){
    this.dataService.deleteRuc(ruc)
  }

  seleccionar(data:any){
    this.selectItem.emit(data)
    this.dataService.checkRuc(data)
  }


}
