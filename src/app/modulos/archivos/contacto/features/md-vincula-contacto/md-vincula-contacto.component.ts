import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MdGenericoComponent, handleResource, BadgeComponent, ToastService, AlertaComponent } from "ng-components-tsi";
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { validaArray } from 'shared-tsi';
import { ContactoService } from '@archivos/contacto/data-access/contacto.service';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";

@Component({
  selector: 'app-md-vincula-contacto',
  imports: [MdGenericoComponent, BadgeComponent, DobleInputBuscarComponent, AlertaComponent],
  templateUrl: './md-vincula-contacto.component.html',
  animations: [fadeInOut],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class MdVinculaContactoComponent {

  private service = inject(ContactoService)
  private toast = inject(ToastService)
  private modalService = inject(NgbActiveModal)

  rxContacts = handleResource(() => this.service.findAll(true, null, 10000))
  dataList = computed(() => this.listResolver(this.rxContacts.value()))
  usedContactos = new Set<number>()
  item = signal<Contacto>(null)

  selected = (item: Contacto) => this.item.set(item)

  change = (value: boolean) => {
    if (value) return
    this.item.set(null)
  }

  listResolver(lst: Contacto[]) {
    if (!validaArray(lst)) return []
    return lst.filter(item => !this.usedContactos.has(item.codcont))
  }

  async confirm() {
    if (!this.item()) {
      this.toast.error('Error', 'Debe seleccionar un contacto para vincular')
      return
    }
    this.modalService.close(this.item())
  }

  getIniciales(nombreCompleto: string): string {
    if (!nombreCompleto) return ''
    return nombreCompleto
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0])
      .join('')
      .toUpperCase();
  }
}