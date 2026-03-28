import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[onlyDay]'
})

export class OnlyDayDirective {

  private elementRef = inject(ElementRef<HTMLInputElement>)

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent): void {
    const inputChar = event.key

    if (event.ctrlKey || event.metaKey || inputChar.length > 1) return

    if (!/^[0-9]$/.test(inputChar)) {
      event.preventDefault()
      return
    }

    const input = this.elementRef.nativeElement
    const currentValue = input.value
    const start = input.selectionStart ?? currentValue.length
    const end = input.selectionEnd ?? currentValue.length

    const proposed = currentValue.substring(0, start) + inputChar + currentValue.substring(end)
    const num = Number(proposed)

    if (num < 1 || num > 31) {
      event.preventDefault()
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') || ''

    if (!/^\d+$/.test(pasted)) {
      event.preventDefault()
      return
    }

    const input = this.elementRef.nativeElement
    const currentValue = input.value
    const start = input.selectionStart ?? currentValue.length
    const end = input.selectionEnd ?? currentValue.length

    const proposed = currentValue.substring(0, start) + pasted + currentValue.substring(end)
    const num = Number(proposed)
    if (num < 1 || num > 31) {
      event.preventDefault()
    }
  }
}
