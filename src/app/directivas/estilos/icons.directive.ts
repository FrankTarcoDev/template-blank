import { Directive, ElementRef, inject, input, OnInit, Renderer2 } from '@angular/core';
import { ICON_CLASSES } from './button.constants';

@Directive({
  selector: '[iconName]',
  standalone: true
})
export class IconsDirective implements OnInit {
  name = input<keyof typeof ICON_CLASSES | string>('agregar', { alias: 'iconName' })

  private elementRef = inject(ElementRef)
  private renderer = inject(Renderer2)

  ngOnInit(): void {
    this.aplicarEstilo()
  }

  aplicarEstilo() {
    this.renderer.addClass(this.elementRef.nativeElement, 'fa')

    const iconClass = ICON_CLASSES[this.name()]
    if (iconClass) {
      this.renderer.addClass(this.elementRef.nativeElement, iconClass)
    }
  }
}