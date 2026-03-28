import { NgClass } from '@angular/common';
import { Component, computed, effect, HostListener, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalDirective, OnlyNumberFlexDirective } from 'ng-components-tsi';
import { getFirstItem } from 'shared-tsi';

@Component({
  selector: 'app-triple-input',
  imports: [FormsModule, DecimalDirective, NgClass, OnlyNumberFlexDirective],
  templateUrl: './triple-input.component.html',
  styleUrl: './triple-input.component.scss'
})
export class TripleInputComponent {

  wlabel = input<number>(0)
  label = input<string>('')
  isRequired = input<boolean>(false)

  type = input<'number-format-decimal' | 'select' | 'input'>('number-format-decimal')
  subtype = input<'date'|'text'>('text')
  lista = input<any[]>([])
  keyCodigo = input<string>('')
  keyDescri = input<string>('')
  joinInfo = input<boolean>(false)
  isVertical = input<boolean>(false)
  withTodos = input<boolean>(true)

  firstItemDefault = input<boolean>(false)

  disabled1 = model<boolean>()
  disabled2 = model<boolean>()
  disabled3 = model<boolean>()

  value = model<any>()
  value2 = model<any>()
  value3 = model<any>()

  changeInput = output<void>()
  activeFocus = input<boolean>(true)

  customBorderColor = input<string>('')
  customBoxShadow = input<string>('')
  customTransition = input<string>('')

  maxLength = input<number>(null)
  maxLength2 = input<number>(null)
  maxLength3 = input<number>(null)

  listName = input<string>('')

  accion1 = output<void>()
  accion2 = output<void>()
  accion3 = output<void>()

  blur1 = input<() => void>(null)
  enter1 = input<() => void>(null)

  blur2 = input<() => void>(null)
  enter2 = input<() => void>(null)

  blur3 = input<() => void>(null)
  enter3 = input<() => void>(null)

  typeKey = input<'string' | 'number'>('number')

  position = input<'start' | 'end' | 'center'>('start')

  isSmallScreen = signal<boolean>(window.innerWidth < 443)

  joinInfoReal = computed(() => this.isSmallScreen() ? true : this.joinInfo());

  formatNumber = input<string>('1.2-2')
  show = input<boolean>(true)
  
  @HostListener('window:resize')
  onResize() {
    this.isSmallScreen.set(window.innerWidth < 443);
  }

  constructor() {
    effect(() => {
      const data = (this.lista() ?? [])
      if (data.length > 0 && this.firstItemDefault()) {
        const firstItem = getFirstItem(data)
        this.value.set(firstItem ? firstItem[this.keyCodigo()] : null)
      }
    })
  }

  emitirChange() {
    this.changeInput.emit()
  }

}
