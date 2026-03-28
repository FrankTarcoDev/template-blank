import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { SesionService, StorageService } from 'core-tsi';
import { NAME_PROYECTO } from '../../utils/constantes';

@Component({
  selector: 'app-select-branch',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './select-branch.component.html',
  styleUrls: ['./select-branch.component.scss', '../../auth.scss']
})

export class SelectBranchComponent {

  private sesion = inject(SesionService)
  private routes = inject(Router)

  produccion: boolean = environment.production
  title = environment.production ? `MÓDULO: ${NAME_PROYECTO}` : `MÓDULO DE PRUEBA: ${NAME_PROYECTO}`
  nombreProyecto = NAME_PROYECTO

  sucursalesList = this.sesion.getSucursales()
  codsuc: number = -1

  ngOnInit(): void {
    this.sucursalesList = this.sucursalesList.filter(suc => suc.activo)

    if (this.sucursalesList.length == 1) {
      this.codsuc = this.sucursalesList[0].codsuc
      this.goToAtajo()
      return
    }
    this.codsuc = this.sesion.getSession().codsuc
  }

  @HostListener('document:keydown', ['$event'])
  handleEnter(_event: KeyboardEvent) {
    if(_event.key !== 'Enter') return
    if (!this.codsuc) {
      return
    }
    this.goToAtajo()
  }

  goToAtajo() {
    StorageService.setCodSuc(this.codsuc)
    this.routes.navigate(['atajos'])
  }
}
