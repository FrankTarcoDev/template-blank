import { NgClass } from '@angular/common';
import { Component, computed, effect, inject, input, OnDestroy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { dropdownAnimation } from '../../../directivas/animaciones/fade-animation';
import { MenuService } from '../../data-access/menu.service';
import { RouteInfo } from '../../utils/vertical-sidebar.metadata';
import { validaArray } from 'shared-tsi';
import { AuthSender } from '../../../auth/models/auth-sender.model';
import { SesionService } from 'core-tsi';
import { KEYMODULO, ModuloRoutes, MODULOS_ROUTES } from '../../utils/modulos';
import { HeaderUiService } from '@layout/service/header-ui-service';
import { environment } from '@environment/environment';

const activeFlyoutKey = signal<string | null>(null)

interface TooltipState { text: string; x: number; y: number }
const activeTooltip = signal<TooltipState | null>(null)

@Component({
  selector: 'app-menu-item',
  imports: [NgClass, RouterLink, RouterLinkActive],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  animations: [dropdownAnimation]
})

export class MenuItemComponent implements OnDestroy {

  private menuService = inject(MenuService)
  private headerUiService = inject(HeaderUiService)
  private readonly sesion = inject(SesionService)

  item = input.required<RouteInfo>()
  isSidebarOpen = input<boolean>(true)
  isSidebarHovering = input<boolean>(false)
  level = input<number>(0)
  open = signal<boolean>(false)

  flyoutY = signal(0)
  expandedFlyoutChild = signal<string | null>(null)
  flyoutTimer: ReturnType<typeof setTimeout> | null = null
  tooltip = activeTooltip

  showFlyout = computed(() =>
    activeFlyoutKey() === this.getFlyoutKey() && this.isSidebarOpen() && window.innerWidth > 1191
  )

  constructor() {
    effect(() => {
      const openMenus = this.menuService.openMenus()
      const currentOpenId = openMenus.get(this.level())
      if (currentOpenId !== this.getItemId()) {
        this.open.set(false)
      }
    })
  }

  ngOnDestroy() {
    if (this.flyoutTimer) clearTimeout(this.flyoutTimer)
    if (activeFlyoutKey() == this.getFlyoutKey()) {
      activeFlyoutKey.set(null)
    }
  }

  hasAccess(menuItem?: RouteInfo): boolean {
    const itemToCheck = menuItem || this.item()
    const accesos = this.sesion.getSession()?.accesos || []

    if (!menuItem && this.item().extralink) {
      return accesos.some(acc => acc.codmod == this.item().moduloID)
    }

    if (!itemToCheck.moduloID && !itemToCheck.accesoID) {
      return true
    }

    return accesos.some(
      (acc: any) =>
        acc.codmod == itemToCheck.moduloID &&
        acc.codacc == itemToCheck.accesoID
    )
  }

  get isSidebarActuallyOpen(): boolean {
    return window.innerWidth <= 1191 ? true : !this.isSidebarOpen()
  }

  get isCollapsedMode(): boolean {
    return window.innerWidth > 1191 && this.isSidebarOpen()
  }

  get accentColor(): string {
    return environment.production ? '#398bf7' : '#c50048'
  }

  getFlyoutKey(): string {
    return `flyout-${this.level()}-${this.item().title}`
  }

  onItemMouseEnter(event: MouseEvent) {
    if (this.flyoutTimer) {
      clearTimeout(this.flyoutTimer)
      this.flyoutTimer = null
    }
    if (this.isCollapsedMode) {
      const el = event.currentTarget as HTMLElement
      const rect = el.getBoundingClientRect()
      const estimatedHeight = Math.max(60, (this.item().submenu?.length ?? 0) * 38 + 52)
      const maxTop = window.innerHeight - estimatedHeight - 8
      this.flyoutY.set(Math.min(rect.top, maxTop))
      activeFlyoutKey.set(this.getFlyoutKey())
    } else if (this.codAcceso()) {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
      let x = rect.right + 10
      let y = rect.top + rect.height / 2
      if (window.innerWidth <= 1191) {
        const sidebarRect = document.getElementById('sidebar')?.getBoundingClientRect()
        if (sidebarRect) {
          x = rect.right - sidebarRect.left + 10
          y = rect.top - sidebarRect.top + rect.height / 2
        }
      }
      activeTooltip.set({ text: this.codAcceso(), x, y })
    }
  }

  onItemMouseLeave() {
    activeTooltip.set(null)
    this.flyoutTimer = setTimeout(() => {
      if (activeFlyoutKey() === this.getFlyoutKey()) {
        activeFlyoutKey.set(null)
        this.expandedFlyoutChild.set(null)
      }
    }, 80)
  }

  showChildTooltip(event: MouseEvent, item: RouteInfo) {
    const cod = this.codAccesoItem(item)
    if (!cod) return
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    activeTooltip.set({ text: cod, x: rect.right + 10, y: rect.top + rect.height / 2 })
  }

  hideChildTooltip() {
    activeTooltip.set(null)
  }

  onFlyoutMouseEnter() {
    if (this.flyoutTimer) {
      clearTimeout(this.flyoutTimer)
      this.flyoutTimer = null
    }
  }

  onFlyoutMouseLeave() {
    this.flyoutTimer = setTimeout(() => {
      if (activeFlyoutKey() === this.getFlyoutKey()) {
        activeFlyoutKey.set(null)
        this.expandedFlyoutChild.set(null)
      }
    }, 80)
  }

  toggleFlyoutChild(child: RouteInfo) {
    if (!child.submenu?.length) return
    const key = child.title + child.path
    this.expandedFlyoutChild.set(this.expandedFlyoutChild() == key ? null : key)
  }

  isFlyoutChildExpanded(child: RouteInfo): boolean {
    return this.expandedFlyoutChild() === (child.title + child.path)
  }

  onFlyoutItemClick(child: RouteInfo, event: MouseEvent) {
    if (child.submenu?.length) {
      event.preventDefault()
      event.stopPropagation()
      this.toggleFlyoutChild(child)
      return
    }
    activeFlyoutKey.set(null)
    if (child.extralink) {
      this.openLink(child.moduloID)
      return
    }
    this.headerUiService.setTypeDocumento(null)
    this.headerUiService.setNumintDocumento(null)
  }

  onFlyoutGrandchildClick(grandchild: RouteInfo) {
    activeFlyoutKey.set(null)
    this.expandedFlyoutChild.set(null)
    if (grandchild.extralink) {
      this.openLink(grandchild.moduloID)
      return
    }
    this.headerUiService.setTypeDocumento(null)
    this.headerUiService.setNumintDocumento(null)
  }

  onFlyoutItemRightClick(event: MouseEvent, child: RouteInfo) {
    if (child.extralink) return
    if (!child.submenu?.length && child.path) {
      event.preventDefault()
      window.open(child.path, '_blank')
    }
  }

  onFlyoutItemMiddleClick(event: MouseEvent, child: RouteInfo) {
    if (event.button === 1 && !child.submenu?.length && child.path && !child.extralink) {
      event.preventDefault()
      window.open(child.path, '_blank')
    }
  }

  toggle() {
    if (this.item().extralink) {
      this.openLink(this.item().moduloID)
      return
    }
    if (this.item()?.submenu?.length > 0) {
      this.open.set(!this.open())
      this.menuService.setOpenMenu(this.level(), this.open() ? this.getItemId() : null)
    } else {
      this.headerUiService.setTypeDocumento(null)
      this.headerUiService.setNumintDocumento(null)
    }
  }

  openLink(codmod: number) {
    const name = KEYMODULO[codmod]
    const config: ModuloRoutes = MODULOS_ROUTES[name]
    window.open(`${config}/${this.getAuthSender()}`)
  }

  onMiddleClick(event: MouseEvent) {
    if (this.item().extralink) {
      this.openLink(this.item().moduloID)
      return;
    }
    if (event.button == 1 && !this.item().submenu?.length && this.item().path) {
      event.preventDefault();
      window.open(this.item().path, '_blank')
    }
  }

  onRightClick(event: MouseEvent) {
    if (this.item().extralink) {
      this.openLink(this.item().moduloID)
      return
    }
    if (!this.item().submenu?.length && this.item().path) {
      event.preventDefault()
      window.open(this.item().path, '_blank')
    }
  }

  isOpen() {
    return this.open()
  }

  getItemId(): string {
    return `${this.level}-${this.item().path}-${this.item().title}`
  }

  codAcceso = () => {
    const { accesoID, moduloID, extralink } = this.item()
    if (extralink && moduloID != null) return `ModuloID: ${moduloID}`
    if (accesoID == null && moduloID == null) return ''
    const mod = moduloID != null ? moduloID : 'ND'
    const acc = accesoID != null ? accesoID : 'ND'
    return `AccesoID: ${mod}-${acc}`
  }

  codAccesoItem(item: RouteInfo): string {
    if (item.extralink && item.moduloID != null) return `ModuloID: ${item.moduloID}`
    if (item.accesoID == null && item.moduloID == null) return ''
    const mod = item.moduloID != null ? item.moduloID : 'ND'
    const acc = item.accesoID != null ? item.accesoID : 'ND'
    return `AccesoID: ${mod}-${acc}`
  }

  manejarRuta(item: RouteInfo) {
    if (item.extralink) return null
    if (validaArray(item.submenu)) return null
    return item.path
  }

  getAuthSender() {
    const sender: AuthSender = {
      ruc: this.sesion.getRuc(),
      coduser: this.sesion.getCodUser(),
      codsuc: this.sesion.getSucursalSelected()
    }
    return btoa(JSON.stringify(sender))
  }
}