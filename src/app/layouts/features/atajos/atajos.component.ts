import { Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '@auth/data-access/auth.service';
import { VencimientoFacade } from '@dashboard/facade/vencimiento.facade';
import { ROLES_USER } from '@shared/utils/constantes';
import { environment } from '@environment/environment';
import { SesionService } from 'core-tsi';
import { handleResource } from "ng-components-tsi";
import { capitalize } from 'shared-tsi';

export interface Atajo {
  codigo: string
  descri: string
  atajo: string
  group: string
  icon?: string
}

@Component({
  selector: 'app-atajos',
  templateUrl: './atajos.component.html',
  styleUrl: './atajos.component.scss',
  providers: [VencimientoFacade]
})

export default class AtajosComponent {

  private authService = inject(AuthService)

  private readonly sesion = inject(SesionService)
  readonly facade_vencimiento = inject(VencimientoFacade)

  rxValida = handleResource(() => this.authService.validateToken())

  isProd = environment.production
  title = `Bienvenido a la próxima generación de <b>eficiencia empresarial.</b>`

  coduser = this.sesion.getValue('rolId', ROLES_USER.NORMAL)
  visible = [ROLES_USER.ADMIN, ROLES_USER.DEVELOPER, ROLES_USER.SUPPORT].includes(this.coduser)

  atajos = signal<Atajo[]>([
    { codigo: '<i class="fa-solid fa-table-columns"></i><i class="fa-solid fa-chevron-left ms-1" style="font-size:10px"></i>', descri: 'Ocultar / mostrar menú', atajo: 'Click', group: 'menú', icon: 'fa-solid fa-table-columns' },
    { codigo: '<i class="fa-solid fa-computer-mouse fs-5"></i> <span class="ms-1">M</span>', descri: 'Abrir en nueva página', atajo: 'Click central', group: 'menú' },

    { codigo: 'B', descri: 'Atrás', atajo: 'Ctrl + B', group: 'botones', icon: 'fas fa-keyboard' },
    { codigo: 'F', descri: 'Buscar', atajo: 'Ctrl + F', group: 'botones' },
    { codigo: 'A', descri: 'Adicionar', atajo: 'Ctrl + A', group: 'botones' },
    { codigo: 'S', descri: 'Guardar', atajo: 'Ctrl + S', group: 'botones' },
    { codigo: 'P', descri: 'Imprimir genérico', atajo: 'Ctrl + P', group: 'botones' },
    { codigo: 'E', descri: 'Excel genérico', atajo: 'Ctrl + E', group: 'botones' },
    { codigo: '<i class="fa-solid fa-filter fs-5"></i>', descri: 'Ocultar contenido', atajo: 'Click', group: 'botones' },

    { codigo: '<i class="fa-solid fa-computer-mouse fs-5"></i> <span class="ms-1">D</span>', descri: 'Impresión de documento', atajo: 'Doble click', group: 'grilla', icon: 'fa-solid fa-table' },
    { codigo: '<i class="fa-solid fa-computer-mouse fs-5"></i> <span class="ms-1">R</span>', descri: 'Modificar documento', atajo: 'Click derecho', group: 'grilla' },
    { codigo: '<i class="fa-solid fa-search fs-5"></i>', descri: 'Escoger filtros', atajo: 'Click', group: 'grilla' },
    { codigo: '<i class="fa-solid fa-cog fs-5"></i>', descri: 'Escoger columnas', atajo: 'Click', group: 'grilla' },

    { codigo: '<i class="fa-solid fa-print fs-5"></i>', descri: 'Imprimir documento', atajo: 'Click', group: 'emisión de documentos', icon: 'fa-solid fa-file-circle-plus' },
    { codigo: '<i class="fa-solid fa-toggle-on fs-5"></i>', descri: 'Continuar registrando', atajo: 'Click', group: 'emisión de documentos' },

    { codigo: 'F2', descri: 'Búsqueda de páginas', atajo: 'F2', group: 'modales', icon: 'fa-regular fa-window-maximize' },
    { codigo: 'F3', descri: 'Búsqueda de documento', atajo: 'F3', group: 'modales' },
    { codigo: 'F4', descri: 'Búsqueda de APIs', atajo: 'F4', group: 'modales' }
  ])

  capitalize = capitalize

  atajosVisibles = computed(() => {
    return this.atajos().filter(item => {
      if (item.atajo == 'F4') {
        return this.visible
      }
      return true
    })
  })

  atajosAgrupados = computed(() => {
    return this.atajosVisibles().reduce((acc, item) => {
      let grupo = acc.find(g => g.key == item.group)
      if (!grupo) {
        grupo = { key: item.group, iconClass: item.icon, items: [] }
        acc.push(grupo)
      }
      grupo.items.push(item)
      return acc
    }, [] as { key: string; iconClass?: string; items: Atajo[] }[])
  })
}