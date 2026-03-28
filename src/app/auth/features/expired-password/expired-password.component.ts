import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { OnlyNumberDirective } from '../../../directivas/inputs/only-number.directive';
import { fadeInOut } from '../../../directivas/animaciones/fade-animation';
import { AuthService } from '../../data-access/auth.service';
import { environment } from '../../../../environments/environment';
import { AuthSender } from '../../models/auth-sender.model';
import { ToastService } from 'ng-components-tsi';
import { NAME_PROYECTO } from '../../utils/constantes';

@Component({
  selector: 'app-expired-password',
  imports: [RouterModule, CommonModule, ReactiveFormsModule, OnlyNumberDirective],
  templateUrl: './expired-password.component.html',
  styleUrls: ['./expired-password.component.scss', '../../auth.scss'],
  animations: [fadeInOut]
})

export class ExpiredPasswordComponent {

  private authService = inject(AuthService)
  private toastService = inject(ToastService)

  private readonly fb = inject(FormBuilder)
  private readonly router = inject(Router)

  produccion: boolean = environment.production
  nombreProyecto = NAME_PROYECTO

  passwordVisibility = signal({
    claveAntigua: false,
    claveNueva: false,
    claveNuevaConfirmar: false
  })

  expiredForm = this.fb.group({
    ruc: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    coduser: ['', Validators.required],
    claveAntigua: ['', [Validators.required, Validators.maxLength(20)]],
    claveNueva: ['', [
      Validators.required,
      Validators.minLength(8),
      this.regexValidator(/[a-z]/, { minuscula: true }),
      this.regexValidator(/[A-Z]/, { mayuscula: true }),
      this.regexValidator(/[0-9]/, { numero: true }),
      this.regexValidator(/[!@#$%^&*(),.?":{}|<>]/, { especial: true })
    ]],
    claveNuevaConfirmar: ['', Validators.required]
  }, {
    validators: this.validatePassword('claveNueva', 'claveNuevaConfirmar')
  })

  regexValidator(regex: RegExp, error: any) {
    return (control: AbstractControl) => {
      if (!control.value) return null
      return regex.test(control.value) ? null : error
    }
  }

  validatePassword(pass1: string, pass2: string) {
    return (formGroup: AbstractControl) => {
      const c1 = formGroup.get(pass1)?.value
      const c2 = formGroup.get(pass2)?.value
      if (c1 != c2) {
        formGroup.get(pass2)?.setErrors({ coinciden: true })
        return { coinciden: true }
      }
      return null
    }
  }

  togglePassword(field: 'claveAntigua' | 'claveNueva' | 'claveNuevaConfirmar') {
    this.passwordVisibility.update(vis => ({ ...vis, [field]: !vis[field] }));
  }

  renovar() {
    if (this.expiredForm.invalid) {
      this.toastService.error('Error', 'Debes completar todos los campos y cumplir los requisitos.')
      return
    }
    const values = this.expiredForm.value
    const sender: AuthSender = {
      ruc: values.ruc!,
      coduser: values.coduser!,
      clave: values.claveAntigua!,
      nuevaclave: values.claveNueva!
    }
    this.authService.renovateClave(sender).subscribe({
      next: () => {
        this.toastService.success('', 'Se renovó la clave correctamente.')
        this.router.navigate(['/login'])
      },
      error: (err) => { this.toastService.error('Error', err.error) }
    })
  }

  back() {
    this.expiredForm.reset()
    this.router.navigate(['/login'])
  }
}
