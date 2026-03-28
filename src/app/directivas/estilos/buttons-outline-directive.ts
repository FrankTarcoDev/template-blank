import { Directive, ElementRef, inject, input, OnInit, Renderer2 } from '@angular/core';
import { OUTLINE_COLOR_CLASSES } from './button.constants';

@Directive({
  selector: '[colorOutlineBtn]',
  standalone: true
})
export class ButtonsOutlineDirective implements OnInit {
  color = input<'azul' | 'rojo' | 'verde' | 'negro' | 'amarillo' | 'gris' | 'plomo' | string>('azul', { alias: 'colorOutlineBtn' })

  private el = inject(ElementRef)
  private renderer = inject(Renderer2)

  ngOnInit(): void {
    this.aplicarEstilos()
  }

  aplicarEstilos() {
    const baseClasses = ['btn', 'btn-rounded', 'me-1', 'fs-8', 'px-3']
    baseClasses.forEach(cls => this.renderer.addClass(this.el.nativeElement, cls))

    const colorClass = OUTLINE_COLOR_CLASSES[this.color()]
    if (colorClass) {
      this.renderer.addClass(this.el.nativeElement, colorClass)
    }
  }
}