import { Component, inject, input, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddRucComponent } from '../add-ruc/add-ruc.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass } from '@angular/common';
import { catchError, concatMap, from, throwError } from 'rxjs';
import { Router, RouterModule } from '@angular/router';
import { fadeInOut } from '../../../directivas/animaciones/fade-animation';
import { GestionUsuarioService } from '../../data-access/gestion-usuario.service';
import { AuthService } from '../../data-access/auth.service';
import { environment } from '../../../../environments/environment';
import { CaptchaSender } from '../../models/captcha-sender.model';
import { StorageService } from 'core-tsi';
import { AuthSender } from '../../models/auth-sender.model';
import { ThemeService } from '../../../layouts/data-access/theme.service';
import { configModal, ToastService } from 'ng-components-tsi';
import { NAME_PROYECTO } from '../../utils/constantes';
import { RecaptchaV19Service } from 'recaptcha-v19';
import { withSpinner } from '../utils/manejar-loading';
import { buildVersionDate, buildVersionNumber } from '../../../../environments/version';
import { themeMap } from '@shared/modals/general/features/md-panel-control/utils/constantes';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterModule, NgClass],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss', '../../auth.scss'],
  animations: [fadeInOut]
})

export class LoginComponent {

  private routes = inject(Router)
  private toastService = inject(ToastService)
  private modalService = inject(NgbModal)
  private gestionService = inject(GestionUsuarioService)
  private formBuilder = inject(FormBuilder)
  private recatpchaService = inject(RecaptchaV19Service)
  private authService = inject(AuthService)
  private themeService = inject(ThemeService)

  produccion: boolean = environment.production
  versionApp = `${buildVersionDate ?? ''} ${buildVersionNumber ?? ''}`
  title = environment.production ? `MÓDULO: ${NAME_PROYECTO}` : `MÓDULO DE PRUEBA: ${NAME_PROYECTO}`
  nombreProyecto = NAME_PROYECTO
  empresa = signal<string>('Seleccionar')
  ruc = signal<string>('')

  authForm = this.formBuilder.group({
    ruc: ['', Validators.required],
    nomuser: ['', Validators.required],
    clave: ['', Validators.required],
  })

  userDefault: any
  showPassword = signal<boolean>(false)

  usersesion = input<string>('')

  togglePassword() {
    this.showPassword.set(!this.showPassword())
  }

  ngOnInit(): void {
    this.userDefault = this.gestionService.getRucSelected()
    if (this.userDefault) {
      this.empresa.set(this.userDefault.empresa)
      this.ruc.set(this.userDefault.ruc)
    }

    if (this.usersesion()) {
      try {
        const decoded = atob(this.usersesion())
        const parsed = JSON.parse(decoded)

        if (parsed.ruc && parsed.coduser) {
          this.authForm.patchValue({
            ruc: parsed.ruc,
            nomuser: parsed.coduser
          })
        }
      } catch (e) {
        console.error('Error al decodificar usersesion:', e)
      }
    }
  }

  validacionInit() {
    const dataForm = this.authForm.value
    const { ruc, nomuser, clave } = dataForm

    if (!ruc) {
      this.toastService.error('Error', 'Debe ingresar un N° de RUC')
      return false
    }
    if (!nomuser) {
      this.toastService.error('Error', 'Debe ingresar un usuario')
      return false
    }
    if (!clave) {
      this.toastService.error('Error', 'Debe ingresar una contraseña')
      return false
    }
    return true
  }

  authUser() {
    if (!this.validacionInit()) return
    from(this.recatpchaService
      .execute('importantAction'))
      .pipe(
        withSpinner(),
        catchError((err) => {
          const transformed = { error: err?.message || err }
          return throwError(() => transformed)
        }),
        concatMap((token: string) => {
          const dto: CaptchaSender = {
            token: token,
          };
          return this.authService.validaCaptcha(dto)
        }),
        catchError((err) => throwError(() => err)),
        concatMap(() => {
          return this.authService.auth(this.armarLoginUser())
        })
      )
      .subscribe({
        next: (res) => {
          if (res.status != 200) {
            return
          }
          let session: any
          session = StorageService.getSession()
          if (!session) {
            return
          }
          // const themeMap: Record<string, string> = {
          //   'DEFAULT': 'light',
          //   'DARK': 'dark',
          //   'SKYBLUE': 'sky-blue',
          //   'AMETHYST': 'purple',
          //   'MATRIX': 'high-contrast-green'
          // };
          const mappedTheme = themeMap[session.themes] || 'light';
          this.themeService.setTheme(mappedTheme);

          this.authService.getGlosaByCompany(session.id_cia, '50')
          this.routes.navigate(['seleccionar-sucursal'])
        },
        error: (err) => {
          this.toastService.error('Error', err.error)
        },
      })
  }

  armarLoginUser(): AuthSender {
    const dataForm = this.authForm.value
    const sender: AuthSender = {
      ruc: dataForm.ruc,
      coduser: dataForm.nomuser,
      clave: btoa(dataForm.clave),
      producto: 'NEWERP'
    }
    return sender
  }

  openCanvas() {
    const _modalRef = this.modalService.open(AddRucComponent, configModal('md'))
    _modalRef.componentInstance.selectItem.subscribe((data: any) => {
      this.empresa.set(data.empresa)
      this.ruc.set(data.ruc)
      _modalRef.close()
    })
  }

  validacion(value: string) {
    if (this.authForm.get(value).touched && this.authForm.get(value).errors) {
      return true
    }
    return false
  }
}
