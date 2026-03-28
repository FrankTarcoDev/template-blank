import { DecimalPipe } from '@angular/common';
import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';
import { NgModel } from '@angular/forms';
import { cleanNumber } from 'shared-tsi';

@Directive({
  selector: '[appDecimal]',
  providers: [DecimalPipe]
})

export class DecimalDirective {

  private elementRef = inject(ElementRef)
  private decimalPipe = inject(DecimalPipe)
  private ngModel = inject(NgModel)

  appDecimal = input<string>('1.2-2')
  isFocused = false

  ngAfterViewInit(): void {
    queueMicrotask(() => {
      this.formatValue()
    })
  }

  @HostListener('blur')
  onBlur(): void {
    this.isFocused = false
    this.formatValue()
  }

  @HostListener('input', ['$event.target.value'])
  onInput(rawValue: string): void {
    const cleaned = rawValue.replace(/[^0-9.,-]/g, '')
    const normalized = cleaned.replace(',', '.')
    const parsed = parseFloat(normalized)

    if (!isNaN(parsed)) {
      this.ngModel.update.emit(parsed)
    }
  }

  private formatValue(): void {
    const value = cleanNumber(this.ngModel.model)
    const formatted = this.decimalPipe.transform(value, (this.appDecimal() ?? '1.2-2'))
    this.elementRef.nativeElement.value = formatted !== null ? formatted : this.decimalPipe.transform(0, (this.appDecimal() ?? '1.2-2'))
  }
}
