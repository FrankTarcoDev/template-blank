import { CommonModule } from '@angular/common';
import { Component, computed, ElementRef, inject, QueryList, Renderer2, signal, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mb-buscar-componentes',
  imports: [CommonModule, FormsModule],
  templateUrl: './md-buscar-componentes.component.html',
  styleUrl: './md-buscar-componentes.component.scss'
})

export class MdBuscarComponentesComponent {

  private readonly modalService = inject(NgbActiveModal)
  private readonly render = inject(Renderer2)
  private readonly elementRef = inject(ElementRef)

  @ViewChildren('itemRef') itemElements!: QueryList<ElementRef>

  readonly modules: { label: string; data: [string, { DESCRI: string; PATH_MODULE: string; ROUTE: string }][] }[] = []

  selectedIndex = signal<number>(-1)
  filtro = signal<string>('')
  activeModule = signal<string | null>(null)
  filteredRoutes = signal<{ nombre: string; ruta: string; modulo: string; moduloIndex: number }[]>([])

  activeModuleIndex = computed(() => this.modules.findIndex(m => m.label === this.activeModule()))

  ngOnInit() {
    this.updateFilter()
  }

  ngAfterViewInit() {
    const inputElement = this.elementRef.nativeElement.querySelector('input')
    if (inputElement) {
      this.render.selectRootElement(inputElement).focus()
    }
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.close()
      return
    }

    if (!this.filteredRoutes().length) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      this.selectedIndex.update(current => (current + 1) % this.filteredRoutes().length)
      this.scrollToSelected()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      this.selectedIndex.update(current => (current - 1 + this.filteredRoutes().length) % this.filteredRoutes().length)
      this.scrollToSelected()
    } else if (event.key === 'Enter' && this.selectedIndex() >= 0) {
      this.goRoute(this.filteredRoutes()[this.selectedIndex()].ruta)
    }
  }

  scrollToSelected() {
    setTimeout(() => {
      const element = this.itemElements.get(this.selectedIndex())
      if (element) {
        element.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    })
  }

  updateFilter() {
    const texto = this.filtro().trim().toLowerCase()
    const moduloActivo = this.activeModule()

    if (texto.length === 0 && !moduloActivo) {
      this.filteredRoutes.set([])
      return
    }

    const modulosToSearch = moduloActivo
      ? this.modules.filter(m => m.label === moduloActivo)
      : this.modules

    const rutas = modulosToSearch.flatMap(({ data, label }) => {
      const moduloIndex = this.modules.findIndex(m => m.label === label)
      return data
        .filter(item => texto ? item[1].DESCRI.toLowerCase().includes(texto) : true)
        .map(([_, route]) => ({
          nombre: route.DESCRI,
          ruta: `${route.PATH_MODULE}${route.ROUTE}`,
          modulo: label,
          moduloIndex
        }))
    })

    this.filteredRoutes.set(rutas)
    this.selectedIndex.set(-1)
  }

  filterByModule(label: string) {
    this.activeModule.set(this.activeModule() === label ? null : label)
    this.updateFilter()
    const inputElement = this.elementRef.nativeElement.querySelector('input')
    if (inputElement) inputElement.focus()
  }

  clearFilter() {
    this.filtro.set('')
    this.activeModule.set(null)
    this.updateFilter()
    const inputElement = this.elementRef.nativeElement.querySelector('input')
    if (inputElement) inputElement.focus()
  }

  goRoute(ruta: string) {
    window.location.href = ruta
  }

  close() {
    this.modalService.close()
  }
}