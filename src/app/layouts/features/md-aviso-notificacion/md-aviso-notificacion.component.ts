import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent, configModal, MdGenericoComponent } from 'ng-components-tsi';
import { AvisoVencimiento } from 'modulos/dashboard/models/aviso-vencimiento';

@Component({
  selector: 'app-md-aviso-notificacion',
  imports: [MdGenericoComponent, ButtonComponent],
  template: `
  <app-md-generico [title]="getTitle()" type="7">
    <ng-template #body>
        @if (secureImage()) {
          <img [src]="secureImage()" class="img-fluid">
        }
    </ng-template>
    <ng-template #footer>
    @if(firtAviso()?.id_log == 99999) {
        <app-button color="rojo" icon="ver" texto="Ver facturas pendientes" (accion)="openFacturasPendientes()"/>
    }
    </ng-template>
  </app-md-generico>
  `
})

export class MdAvisoNotificacionComponent {

  private readonly modalService = inject(NgbModal)
  private readonly sanitizer = inject(DomSanitizer)

  avisosList = signal<AvisoVencimiento[]>([])

  firtAviso = () => this.avisosList()?.[0]

  getTitle(): string { return this.firtAviso()?.titulo }

  secureImage(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustUrl(`data:image/jpeg;base64,${this.firtAviso()?.imgnoti}`)
  }

  async openFacturasPendientes() {
    const { MdDocumentosPendientesTsiComponent } = await import('@layout/features/md-documentos-pendientes-tsi/md-documentos-pendientes-tsi.component')
    this.modalService.open(MdDocumentosPendientesTsiComponent, configModal('lg'))
  }
}
