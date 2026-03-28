import { CommonModule } from '@angular/common';
import { Component, computed, ElementRef, HostListener, inject, reflectComponentType, signal, ViewChild } from '@angular/core';
import { ChildrenOutletContexts, NavigationEnd, Router, RouterModule } from '@angular/router';
import { NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { VerticalHeaderComponent } from '@layout/ui/vertical-header/vertical-header.component';
import { MenuItemComponent } from '@layout/ui/menu-item/menu-item.component';
import { ROUTES } from '@layout/utils/vertical-menu-items';
import { RouteInfo } from '@layout/utils/vertical-sidebar.metadata';
import { environment } from '@environment/environment';
import { SesionService } from 'core-tsi';
import { configModal } from 'ng-components-tsi';
import { BottomNavigationComponent, BottomNavItem } from '@layout/ui/bottom-navigation/bottom-navigation.component';
import { DetectorService } from '@layout/data-access/detector.service';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-full',
  imports: [CommonModule, RouterModule, NgbDropdownModule, VerticalHeaderComponent, MenuItemComponent, BottomNavigationComponent],
  templateUrl: './full.component.html',
  styleUrl: './full.component.scss',
})

export class FullComponent {

  private readonly sesion = inject(SesionService)
  private readonly modalService = inject(NgbModal)
  private readonly detectorService = inject(DetectorService)
  private readonly contexts = inject(ChildrenOutletContexts)
  private readonly router = inject(Router)

  private verticalHeaderSignal = signal<VerticalHeaderComponent | null>(null)

  menuItems: RouteInfo[] = ROUTES

  isSidebarOpen = signal<boolean>(false)
  isSidebarHovering = signal<boolean>(false)
  isScrolled = signal<boolean>(false)

  isDesktop = window.innerWidth >= 1191
  isMobileView = signal<boolean>(window.innerWidth <= 667)
  sidebarWidth = signal<number>(260)

  openItems = new Set<RouteInfo>()

  isTcOpen = signal<boolean>(false)
  tcRefreshTrigger = signal(0)

  produccion = environment.production

  nombreUser = this.sesion.getSession().nombres ?? ''
  codsuc = this.sesion.getSucursalSelected()
  sucursalesList = this.sesion.getSucursales();
  nombreSucursal = this.sucursalesList?.find(s => s.codsuc == this.codsuc)?.sucursal ?? '';
  idCia = this.sesion.getIdCia()

  get userInitials(): string {
    return this.nombreUser.split(' ').filter(Boolean).slice(0, 2).map(n => n[0].toUpperCase()).join('')
  }

  constructor() {
    const accentColor = environment.production ? '#398bf7' : '#c50048'
    document.documentElement.style.setProperty('--sidebar-accent', accentColor)

    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe(() => {
      const component = this.contexts.getContext('primary')?.outlet?.component
      if (component) {
        const mirror = reflectComponentType(component.constructor as any)
        if (mirror) this.detectorService.setComponente(mirror.selector)
      }
    })
  }

  /*
  rxTipoCambio = handleResource(() => this.tipoCambioService.getTipoCambio(this.recursos.getFechaActual()), this.tcRefreshTrigger)
  tipocambioList = computed(() => {
    const tc = this.rxTipoCambio.value()
    if (!tc) return []
    return [
      { icon: 'fas fa-coins', label: 'TC. Compra', value: tc.compra ?? '-' },
      { icon: 'fas fa-coins', label: 'TC. Venta', value: tc.venta ?? '-' },
      { icon: 'fas fa-coins', label: 'F. Compra', value: tc.fcompra ?? '-' },
      { icon: 'fas fa-coins', label: 'F. Venta', value: tc.fventa ?? '-' }
    ]
  })*/

  @ViewChild('contentContainer') contentContainer: ElementRef
  @ViewChild('sidebar') sidebarRef!: ElementRef<HTMLDivElement>
  @ViewChild(VerticalHeaderComponent)
  set verticalHeader(vh: VerticalHeaderComponent | undefined) {
    if (vh) this.verticalHeaderSignal.set(vh)
  }

  toggleMenu(item: RouteInfo) {
    if (this.openItems.has(item)) {
      this.openItems.delete(item)
    } else {
      this.openItems.add(item)
    }
  }

  isOpen(item: RouteInfo): boolean {
    return this.openItems.has(item)
  }

  toggleSidebar() {
    this.isSidebarOpen.set(!this.isSidebarOpen())
    this.updateSidebarWidth()
  }

  toggleTipoCambio() {
    const isOpening = !this.isTcOpen()
    if (isOpening) this.tcRefreshTrigger.update(v => v + 1)
    this.isTcOpen.update(v => !v)
  }

  closeSidebar() {
    this.isSidebarOpen.set(false)
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isDesktop = event.target.innerWidth >= 1191
    this.isMobileView.set(event.target.innerWidth <= 667)
    if (this.isDesktop) {
      this.isSidebarOpen.set(false)
    }
  }

  ngAfterViewInit() {
    if (this.contentContainer) {
      this.contentContainer.nativeElement.addEventListener('scroll', () => {
        const scrollTop = this.contentContainer.nativeElement.scrollTop
        this.isScrolled.set(scrollTop > 0)
      })
    }
    if (this.sidebarRef) {
      this.sidebarRef.nativeElement.addEventListener('transitionend', (event: TransitionEvent) => {
        if (event.propertyName == 'max-width') {
          this.updateSidebarWidth()
        }
      })
    }
    window.addEventListener('resize', () => this.updateSidebarWidth())
    this.updateSidebarWidth()
  }

  get isSidebarActuallyOpen(): boolean {
    return window.innerWidth <= 1191 ? true : !this.isSidebarOpen()
  }

  updateSidebarWidth() {
    if (this.sidebarRef) {
      const newWidth = this.sidebarRef.nativeElement.offsetWidth
      this.sidebarWidth.set(newWidth)
    }
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (window.innerWidth > 1191) return
    const sidebarEl = this.sidebarRef?.nativeElement
    const toggleButton = document.querySelector('app-vertical-header')

    if (this.isSidebarOpen() && sidebarEl &&
      !sidebarEl.contains(event.target as Node) &&
      !toggleButton?.contains(event.target as Node)) {
      this.isSidebarOpen.set(false)
    }
  }

  onSidebarHoverEnter() {
    if (window.innerWidth > 1191 && this.isSidebarOpen()) {
      this.isSidebarHovering.set(true)
    }
  }

  onSidebarHoverLeave() {
    if (window.innerWidth > 1191 && this.isSidebarOpen()) {
      this.isSidebarHovering.set(false)
    }
  }

  bottomMenuItems = computed<BottomNavItem[]>(() => {
    const vh = this.verticalHeaderSignal()
    if (!vh) return []
    const addDropdown = (condition: boolean, icon: string, label: string, listFn: () => any[], mapFn: (item: any) => any, extra?: Partial<BottomNavItem>) => {
      if (!condition) return
      const items = listFn().map(mapFn)
      if (items.length) menu.push({ icon, label, type: 'dropdown', items, ...extra })
    }
    const menu: BottomNavItem[] = [
      ...(vh.typeDocumento() && vh.numint() ? [{ icon: 'fas fa-print', label: 'Imprimir', action: () => vh.printDocument() }] : []),
      ...(vh.haveModulo12() ? [{ icon: 'fas fa-file-invoice-dollar', label: 'Deudas', action: () => vh.openFacturasPendientes() }] : [])
    ]
    addDropdown(
      vh.haveBusquedas(), 'fas fa-search', 'Buscar',
      () => [...vh.busquedasList(), { icon: 'fas fa-search', label: 'Documentación', accion: () => this.openBusquedaDocumentacion() }],
      b => ({ icon: b.icon, label: b.label, action: b.accion })
    )
    addDropdown(
      vh.haveMantenimientos(), 'fas fa-users', 'Mant.',
      () => vh.mantenimientosList(),
      m => ({ icon: m.icon || 'fas fa-cog', label: m.label, action: m.accion })
    )
    addDropdown(
      vh.haveConsultas(), 'fas fa-book-open', 'Consul.',
      () => vh.consultasList(),
      c => ({ icon: c.icon || 'fas fa-book', label: c.label, action: c.accion })
    )
    addDropdown(
      vh.haveMovimientos(), 'fas fa-newspaper', 'Mov.',
      () => vh.movimientosList(),
      m => ({ icon: m.icon || 'fas fa-list', label: m.label, action: m.accion })
    )
    addDropdown(
      vh.tipocambioList().length > 0, 'fas fa-coins', 'TC',
      () => vh.tipocambioList(),
      tc => ({ icon: tc.icon, label: tc.label, value: tc.value, action: () => vh.copyTipoCambio(tc.value) }),
      { onOpen: () => vh.refreshTc.update(v => (v ?? 0) + 1) }
    )
    return menu
  })

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (this.modalService.hasOpenModals()) return
    if (event.key == 'F6') {
      event.preventDefault()
      this.openBusquedaDocumentacion()
    }
  }

  async openBusquedaDocumentacion() {
    const { MdBuscarDocumentacionComponent } = await import('@layout/features/md-buscar-documentacion/md-buscar-documentacion.component')
    this.modalService.open(MdBuscarDocumentacionComponent, configModal())
  }
}