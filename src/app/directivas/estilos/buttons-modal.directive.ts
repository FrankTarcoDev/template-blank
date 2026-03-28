import { Directive, ElementRef, inject, input, OnInit, Renderer2 } from '@angular/core';
import { COLOR_CLASSES } from './button.constants';

@Directive({
  selector: '[colorBtn]',
  standalone: true
})
export class ButtonsModalDirective implements OnInit {
  color = input<'azul' | 'rojo' | 'verde' | 'negro' | 'amarillo' | 'gris' | 'plomo' | 'none' | string>('azul', { alias: 'colorBtn' })

  private el = inject(ElementRef)
  private renderer = inject(Renderer2)

  ngOnInit(): void {
    this.aplicarEstilos()
  }

  aplicarEstilos() {
    const baseClasses = ['btn', 'btn-sm', 'py-2', 'px-4', 'btn-rounded', 'me-1']
    baseClasses.forEach(cls => this.renderer.addClass(this.el.nativeElement, cls))

    if (this.color() === 'none') {
      this.renderer.removeClass(this.el.nativeElement, 'py-2')
      this.renderer.removeClass(this.el.nativeElement, 'px-4')
      this.renderer.addClass(this.el.nativeElement, 'bg-none')
      this.renderer.addClass(this.el.nativeElement, 'border-0')
      this.renderer.addClass(this.el.nativeElement, 'fs-6')
      this.renderer.addClass(this.el.nativeElement, 'fw-7')
    } else {
      const colorClass = COLOR_CLASSES[this.color()]
      if (colorClass) {
        this.renderer.addClass(this.el.nativeElement, colorClass)
      }
    }
  }
}