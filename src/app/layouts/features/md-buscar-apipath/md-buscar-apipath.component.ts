import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BadgeComponent, MdGenericoComponent, ToastService, NavTabsComponent, TabItemComponent } from 'ng-components-tsi';
import { StorageService } from 'core-tsi';
import { ApiHistoryService } from '@layout/data-access/api-history.service';
import { ApiHistory } from '@layout/models/api-history';
import { getFirstItem, validaArray } from 'shared-tsi';
import { ConsoleContainerComponent } from "@layout/ui/console-container/console-container.component";

@Component({
  selector: 'app-mb-buscar-apipath',
  imports: [CommonModule, FormsModule, MdGenericoComponent, BadgeComponent, ConsoleContainerComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './md-buscar-apipath.component.html',
  styleUrl: './md-buscar-apipath.component.scss'
})
export class MdBuscarApipathComponent {

  readonly apiHistoryService = inject(ApiHistoryService)
  private readonly toast = inject(ToastService)

  // ── Selección y UI ────────────────────────────────────────────────────────
  selected      = signal<ApiHistory | null>(null)
  activeTab     = signal<number>(1)
  isCopied      = signal(false)
  isCurlCopied  = signal(false)

  dataTab = {
    request:  { title: 'Request',  active: 1 },
    response: { title: 'Response', active: 2 },
    curl:     { title: 'cURL',     active: 3 },
  } as const

  // ── Filtros ───────────────────────────────────────────────────────────────
  filterText     = signal('')
  methodFilter   = signal<string>('ALL')
  showOnlyErrors = signal(false)

  availableMethods = computed(() => {
    const methods = [...new Set(this.apiHistoryService.lstApiHistory().map(r => r.method))]
    return methods
  })

  filteredList = computed(() => {
    const q          = this.filterText().toLowerCase().trim()
    const method     = this.methodFilter()
    const errorsOnly = this.showOnlyErrors()
    let list         = this.apiHistoryService.lstApiHistory()

    if (method !== 'ALL') list = list.filter(r => r.method === method)
    if (errorsOnly)        list = list.filter(r => !r.ok)
    if (q) list = list.filter(r =>
      r.url.toLowerCase().includes(q)    ||
      r.method.toLowerCase().includes(q) ||
      r.descri?.toLowerCase().includes(q)||
      String(r.status).includes(q)
    )
    return list
  })

  // ── Estadísticas ─────────────────────────────────────────────────────────
  stats = computed(() => {
    const list       = this.apiHistoryService.lstApiHistory()
    const total      = list.length
    const errors     = list.filter(r => !r.ok).length
    const successRate = total > 0 ? Math.round(((total - errors) / total) * 100) : 0
    const avgDuration = total > 0 ? Math.round(list.reduce((s, r) => s + r.duration, 0) / total) : 0
    return { total, errors, successRate, avgDuration }
  })

  // ── Performance bar ───────────────────────────────────────────────────────
  maxDuration = computed(() => {
    const list = this.apiHistoryService.lstApiHistory()
    return list.length ? Math.max(...list.map(r => r.duration)) : 1
  })

  getDurationPercent(duration: number): number {
    return Math.min(Math.round((duration / this.maxDuration()) * 100), 100)
  }

  getDurationColor(duration: number): 'fast' | 'medium' | 'slow' {
    if (duration < 200) return 'fast'
    if (duration < 800) return 'medium'
    return 'slow'
  }

  // ── Constructor ──────────────────────────────────────────────────────────
  constructor() {
    effect(() => {
      const det = this.apiHistoryService.lstApiHistory()
      if (!validaArray(det)) return
      this.selected.set(getFirstItem<ApiHistory>(det))
    })
  }

  // ── Acciones ─────────────────────────────────────────────────────────────
  selectRequest(req: ApiHistory) {
    this.selected.set(req)
    this.activeTab.set(1)
  }

  clearHistory() {
    this.apiHistoryService.clear()
    this.selected.set(null)
    this.methodFilter.set('ALL')
    this.showOnlyErrors.set(false)
    this.filterText.set('')
  }

  copy(path: string) {
    navigator.clipboard.writeText(path).then(() => {
      this.toast.success('Éxito', 'API URL copiada al portapapeles')
      this.isCopied.set(true)
      setTimeout(() => this.isCopied.set(false), 2000)
    }).catch(() => this.toast.error('Error', 'Error al copiar API URL.'))
  }

  shareTelegram(req: ApiHistory) {
    const text = encodeURIComponent(
      `Servicio REST\nMétodo: ${req.method}\nDescripción: ${req.descri}\n`
    )
    const url = encodeURIComponent(req.url)
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank')
  }

  // ── cURL Generator ────────────────────────────────────────────────────────
  generateCurl(req: ApiHistory): string {
    const sesion = StorageService.getSession()
    const parts: string[] = [`curl -X ${req.method}`]
    parts.push(`  '${req.url}'`)
    parts.push(`  -H 'Authorization: ${sesion.token}'`)
    if (req.body) {
      parts.push(`  -H 'Content-Type: application/json'`)
      parts.push(`  -d '${JSON.stringify(req.body)}'`)
    }
    return parts.join(' \\\n')
  }

  copyCurl(req: ApiHistory) {
    navigator.clipboard.writeText(this.generateCurl(req)).then(() => {
      this.toast.success('Éxito', 'cURL copiado al portapapeles')
      this.isCurlCopied.set(true)
      setTimeout(() => this.isCurlCopied.set(false), 2000)
    }).catch(() => this.toast.error('Error', 'Error al copiar cURL.'))
  }

  // ── Helpers ───────────────────────────────────────────────────────────────
  getMethodClass(method: string) {
    switch (method) {
      case 'POST':   return 'bg-info'
      case 'GET':    return 'bg-success text-blank'
      case 'PATCH':  return 'bg-warning text-dark'
      case 'DELETE': return 'bg-danger'
      default:       return 'bg-secondary'
    }
  }

  getMethodChipClass(method: string): string {
    switch (method) {
      case 'GET':    return 'chip-get'
      case 'POST':   return 'chip-post'
      case 'PATCH':  return 'chip-patch'
      case 'DELETE': return 'chip-delete'
      default:       return ''
    }
  }
}
