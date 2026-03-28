import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OnlyNumberDirective } from '../../../directivas/inputs/only-number.directive';
import { AuthService } from '../../data-access/auth.service';
import { environment } from '../../../../environments/environment';
import { AuthSender } from '../../models/auth-sender.model';
import { ToastService } from 'ng-components-tsi';
import { NAME_PROYECTO } from '../../utils/constantes';

@Component({
  selector: 'app-recover-password',
  imports: [RouterModule, CommonModule, ReactiveFormsModule, OnlyNumberDirective],
  templateUrl: './recover-password.component.html',
  styleUrls: ['./recover-password.component.scss', '../../auth.scss'],
})
export class RecoverPasswordComponent {

  private fb = inject(FormBuilder)
  private toastService = inject(ToastService)
  private authService = inject(AuthService)
  private router = inject(Router)

  produccion: boolean = environment.production
  nombreProyecto = NAME_PROYECTO

  recoverForm = this.fb.group({
    ruc: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    usuario: ['', Validators.required]
  })

  enviar() {
    if (this.recoverForm.valid) {
      const formValues = this.recoverForm.value

      const sender: AuthSender = {
        ruc: formValues.ruc!,
        coduser: formValues.usuario!
      }

      this.authService.generateClave(sender).subscribe({
        next: (res) => {
          this.toastService.success('', 'Se generó correctamente.')
          this.router.navigate(['/login'])
        }, error: (err) => {
          this.toastService.error('Error', err.error)
        }
      })
    } else {
      this.toastService.error('Error', 'Debes completar todos los campos')
    }
  }
}
