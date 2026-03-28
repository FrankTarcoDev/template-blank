import { Directive, ElementRef, inject, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: 'input[type=checkbox][animatedCheckbox]',
  standalone: true
})

export class AnimatedCheckboxDirective {

  @Input() cbClass: 'success' | 'danger' | 'warning' | 'info' | '' = '';

  private el = inject(ElementRef<HTMLInputElement>);
  private renderer = inject(Renderer2);

  ngOnInit() {
    const input = this.el.nativeElement;
    const label = input.closest('label');
    if (!label) return;

    this.renderer.addClass(label, 'checkbox-animated');

    if (this.cbClass) {
      this.renderer.addClass(label, this.cbClass);
    }
  }
}