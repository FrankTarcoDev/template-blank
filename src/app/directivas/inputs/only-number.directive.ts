import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[onlyNumber]'
})

export class OnlyNumberDirective {

  private elementRef = inject(ElementRef)

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent): void {
    const inputChar = event.key

    if (event.ctrlKey || event.metaKey || inputChar.length > 1) return

    const input = this.elementRef.nativeElement
    const currentValue = input.value
    const start = input.selectionStart ?? currentValue.length
    const end = input.selectionEnd ?? currentValue.length

    const proposed =
      currentValue.substring(0, start) +
      inputChar +
      currentValue.substring(end)

    const regex = /^-?\d*\.?\d*$/

    if (!regex.test(proposed)) {
      event.preventDefault()
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') || ''
    const input = this.elementRef.nativeElement
    const currentValue = input.value
    const start = input.selectionStart ?? currentValue.length
    const end = input.selectionEnd ?? currentValue.length

    const proposed =
      currentValue.substring(0, start) +
      pasted +
      currentValue.substring(end)

    const regex = /^-?\d*\.?\d*$/

    if (!regex.test(proposed)) {
      event.preventDefault()
    }
  }
}
