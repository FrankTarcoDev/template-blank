import { CommonModule } from '@angular/common';
import { Component, effect, input, model } from '@angular/core';

@Component({
  selector: 'app-switch-activo',
  imports: [CommonModule],
  templateUrl: './switch-activo.component.html',
  styleUrl: './switch-activo.component.scss'
})
export class SwitchActivoComponent {

  valueOn = input.required<any>()
  valueOff = input.required<any>()

  labelOn = input<string>('Activo')
  labelOff = input<string>('Inactivo')

  iconOn = input<string>('fas fa-check')
  iconOff = input<string>('fas fa-times')

  colorOn = input<string>('bg-exito')
  colorOff = input<string>('bg-error')

  id = input<string>('mode')

  model = model<any>()

  _checked = false

  constructor() {
    effect(() => {
      this._checked = this.model() === this.valueOn()
    });
  }

  toggle(event: Event) {
    const checkbox = event.target as HTMLInputElement
    this.model.set(checkbox.checked ? this.valueOn() : this.valueOff())
  }

  currentLabel() {
    return this._checked ? this.labelOn() : this.labelOff()
  }

  currentColor() {
    return this._checked ? this.colorOn() : this.colorOff()
  }

  currentIcon() {
    return this._checked ? this.iconOn() : this.iconOff()
  }
}