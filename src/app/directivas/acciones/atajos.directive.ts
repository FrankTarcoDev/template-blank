import { Directive, HostListener, input, output } from '@angular/core';

@Directive({
  selector: '[atajoTecla]'
})

export class AtajosDirective {

  altKeyCombination = input<string>('')
  emitirAtajo = output<void>()

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      event.key.toLowerCase() === this.altKeyCombination().toLowerCase()) {
      event.preventDefault()
      this.emitirAtajo.emit()
    }
  }
}
