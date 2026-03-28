import { Component, computed, effect, HostListener, inject, input, model, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-console-file',
  imports: [],
  templateUrl: './console-file.component.html',
  styleUrl: './console-file.component.scss',
  animations:[fadeInOut]
})
export class ConsoleFileComponent {

  private sanitizer = inject(DomSanitizer)

  /*--ENTRADA  */
  isLoadingIA = input<boolean>(false)
  currentFile = model<File | null>(null)

  previewUrl = signal<SafeResourceUrl | null>(null)
  previewType = signal<'image' | 'pdf' | null>(null)
  previewFileName = signal<string>('')
  previewMinimized = signal<boolean>(false)
  panelWidth = signal<number>(520)
  panelHeight = signal<number>(560)
  panelLeft = signal<number>(0)
  panelTop = signal<number>(0)
  isResizing = signal<boolean>(false)
  isDragging = signal<boolean>(false)

  private _previewBlobUrl = signal<string | null>(null)
  showPreview = signal<boolean>(false)

  private _resizing: { edge: string; startX: number; startY: number; startW: number; startH: number; startLeft: number; startTop: number } | null = null
  private _dragging: { startX: number; startY: number; startLeft: number; startTop: number } | null = null

  private trigger = effect(() => {
    if (this.currentFile()) {
      this.openPreview(this.currentFile())
    }else{
      this.closePreview()
    }
  })

  openPreview(file: File) {
    this._previewBlobUrl.set(URL.createObjectURL(file))
    const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this._previewBlobUrl())
    this.showPreview.set(true)
    this.previewUrl.set(safeUrl)
    this.previewFileName.set(file.name)
    this.previewType.set(file.type === 'application/pdf' ? 'pdf' : 'image')
    this.previewMinimized.set(false)

    const h = Math.round(window.innerHeight * 0.75)
    const w = Math.round(window.innerWidth * 0.32)
    this.panelHeight.set(h)
    this.panelWidth.set(w)
    this.panelLeft.set(window.innerWidth - w - 24)
    this.panelTop.set(window.innerHeight - h - 24)
  }

  closePreview() {
    if (this._previewBlobUrl()) {
      URL.revokeObjectURL(this._previewBlobUrl())
      this._previewBlobUrl.set(null)
    }
    this.currentFile.set(null)
    this.showPreview.set(false)
    this.previewUrl.set(null)
    this.previewType.set(null)
    this.previewFileName.set('')
  }

  togglePreviewMinimized() {
    this.previewMinimized.set(!this.previewMinimized())
  }

  startDrag(event: MouseEvent) {
    if ((event.target as HTMLElement).closest('button')) return
    event.preventDefault()
    this._dragging = {
      startX: event.clientX,
      startY: event.clientY,
      startLeft: this.panelLeft(),
      startTop: this.panelTop()
    }
    this.isDragging.set(true)
  }

  startResize(edge: string, event: MouseEvent) {
    event.preventDefault()
    this._resizing = {
      edge,
      startX: event.clientX,
      startY: event.clientY,
      startW: this.panelWidth(),
      startH: this.panelHeight(),
      startLeft: this.panelLeft(),
      startTop: this.panelTop()
    }
    this.isResizing.set(true)
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (this._dragging) {
      const dx = event.clientX - this._dragging.startX
      const dy = event.clientY - this._dragging.startY
      this.panelLeft.set(Math.max(0, Math.min(window.innerWidth - this.panelWidth(), this._dragging.startLeft + dx)))
      this.panelTop.set(Math.max(0, Math.min(window.innerHeight - 38, this._dragging.startTop + dy)))
      return
    }
    if (!this._resizing) return
    const { edge, startX, startY, startW, startH, startLeft, startTop } = this._resizing
    const dxL = event.clientX - startX  // positive = mouse moved right
    const dyT = event.clientY - startY  // positive = mouse moved down

    if (edge === 'w' || edge === 'nw' || edge === 'sw') {
      // El borde derecho no se mueve → el máximo ancho es startLeft + startW
      const newW = Math.max(320, Math.min(startLeft + startW, startW - dxL))
      this.panelWidth.set(newW)
      this.panelLeft.set(startLeft + startW - newW)
    }
    if (edge === 'e' || edge === 'ne' || edge === 'se') {
      // El borde izquierdo no se mueve → máximo hasta el borde derecho de la ventana
      this.panelWidth.set(Math.max(320, Math.min(window.innerWidth - startLeft, startW + dxL)))
    }
    if (edge === 'n' || edge === 'nw' || edge === 'ne') {
      // El borde inferior no se mueve → el máximo alto es startTop + startH
      const newH = Math.max(240, Math.min(startTop + startH, startH - dyT))
      this.panelHeight.set(newH)
      this.panelTop.set(startTop + startH - newH)
    }
    if (edge === 's' || edge === 'sw' || edge === 'se') {
      // El borde superior no se mueve → máximo hasta el borde inferior de la ventana
      this.panelHeight.set(Math.max(240, Math.min(window.innerHeight - startTop, startH + dyT)))
    }
  }

  @HostListener('document:mouseup')
  onMouseUp() {
    if (this._dragging) {
      this._dragging = null
      this.isDragging.set(false)
      return
    }
    if (!this._resizing) return
    this._resizing = null
    this.isResizing.set(false)
  }
}
