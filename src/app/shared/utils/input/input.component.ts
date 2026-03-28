import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, linkedSignal, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { OnlyDayDirective } from '@directive/inputs/only-day.directive';
import { DecimalDirective, OnlyNumberDirective, SwitchActivoComponent, OnlyNumberFlexDirective, CaracteresCodigoDirective } from 'ng-components-tsi';
import { beep, cleanNumber, formatDecimal, getFirstItem } from 'shared-tsi';

const NUMBER_TYPES = new Set(['number-format-decimal', 'number-integer', 'number'])

@Component({
  selector: 'app-input',
  imports: [FormsModule, CommonModule, DecimalDirective, OnlyNumberDirective, OnlyDayDirective, SwitchActivoComponent, OnlyNumberFlexDirective, CaracteresCodigoDirective],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  animations: [fadeInOut],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class InputComponent {
  wlabel = input<number>(0)
  label = input<string>('')
  placeholder = input<string>('')
  withBuscar = input<boolean>(false)
  iconButton = input<string>('fa fa-search')
  classButton = input<string>('bg-search')
  isRequired = input<boolean>(false)
  type = input<'text' | 'text-area' | 'date' | 'number' | 'select' | 'number-format-decimal' | 'number-integer' | 'time' | 'day' | 'input-switch'>('text')
  typeStandar = linkedSignal(() => this.type())
  position = input<'start' | 'end' | 'center'>('start')
  value = model<any>()
  value2 = model<any>()
  position_row = input<'center' | 'start' | 'end'>('center')
  withChangeInput = input<boolean>(false)
  disabled = model<boolean>(false)
  isImportant = input<boolean>(false)
  lista = input<any[]>([])
  keyCodigo = input<string>('')
  keyDescri = input<string>('')
  joinInfo = input<boolean>(false)

  distintInputs = ['text-area', 'select', 'date', 'number-format-decimal', 'number-integer', 'time', 'day', 'input-switch']
  withTodos = input<boolean>(true)
  allDisabled = model<boolean>(false)

  isVertical = input<boolean>(false)
  alto = input<number>(72)

  formatNumber = input<string>('1.2-2')
  blur = input<() => void>(null)
  enter = input<() => void>(null)
  keyup = input<() => void>(null)

  invalidInput = model<boolean>(false)

  accion = output<void>()

  activeFocus = input<boolean>(true)

  customBorderColor = input<string>('')
  customBoxShadow = input<string>('')
  customTransition = input<string>('')

  maxLength = input<number>(null)

  valueSize = computed(() => this.value()?.length || 0)

  textoAyuda = input<string>('')
  sinAyuda = input<boolean>(false)

  maxWidth = input<number>()
  changeInput = output<any>()

  showTopLabel = input<boolean>(false)
  topLabelText = input<string>('')

  firstItemDefault = input<boolean>(false)
  typeKey = input<'string' | 'number'>('number')
  validaCodigo = input<boolean>(false)
  maxValue = input<number | null>(null)
  private static nextId = 0;
  readonly inputId = `app-input-${InputComponent.nextId++}`;

  constructor() {
    effect(() => {
      if (this.invalidInput()) beep()
    })

    effect(() => {
      const data = (this.lista() ?? [])
      if (data.length > 0 && this.firstItemDefault()) {
        const firstItem = getFirstItem(data)
        this.value.set(firstItem ? firstItem[this.keyCodigo()] : null)
      }
    })
  }

  ngOnInit() {
    this.typeStandar.set(this.type())
  }

  ejecutarAccion() {
    this.accion.emit()
  }

  changeInputAction() {
    if (this.typeStandar() == 'select') {
      this.typeStandar.set('text')
      return
    }
    this.typeStandar.set('select')
  }

  focusInput() {
    this.invalidInput.set(false)
  }

  callBlur() {
    if (this.typeStandar() == 'day') {
      const val = this.value()

      if (!val || val.toString().trim() == '') {
        this.invalidInput.set(true)
        beep()
        return
      }

      const num = Number(val)
      if (isNaN(num) || num < 1 || num > 31) {
        this.invalidInput.set(true)
        beep()
        return
      }
      this.invalidInput.set(false)
    }

    if (NUMBER_TYPES.has(this.typeStandar())) {
      const max = this.maxValue()
      if (max != null && cleanNumber(this.value()) > max)
        this.value.set(formatDecimal(max, this.formatNumber()))
    }

    if (this.blur()) this.blur()()
  }

  emitirChange() {
    const encontrar = this.lista().find(item => item[this.keyCodigo()] == this.value())
    this.changeInput.emit(encontrar)
  }

}
