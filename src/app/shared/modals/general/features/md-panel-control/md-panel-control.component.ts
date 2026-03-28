import { Component, computed, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CheckBoxComponent, InputComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, ToastService } from 'ng-components-tsi';
import { Usuario } from './models/usuario.model';
import { SesionService } from 'core-tsi';
import { ThemeService } from '@layout/data-access/theme.service';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from './data-access/usuario.service';
import { propiedadesUsuario, requerimentsClave, requirements, themesList, tipoFirmaList } from './utils/constantes';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { validateEmail } from './utils/funciones';
import { ImagenBase64 } from '@archivos/articulo/mantenimiento/models/imagenBase64.model';
const NO_IMAGE = 'assets/images/noimage.png'
@Component({
  selector: 'app-md-panel-control',
  imports: [MdGenericoComponent, NavTabsComponent, TabItemComponent, InputComponent, ButtonComponent, CheckBoxComponent, NgClass, FormsModule],
  templateUrl: './md-panel-control.component.html',
  styleUrl: './md-panel-control.component.scss'
})
export class MdPanelControlComponent {
  private sesion = inject(SesionService)
  private usuarioService = inject(UsuarioService)
  private modalActive = inject(NgbActiveModal)
  private alertErrorService = inject(AlertErrorService)
  private alertConfirmationService = inject(AlertConfirmationService)
  private toast = inject(ToastService)
  private themeService = inject(ThemeService)
  activeTab = signal<number>(1)
  wlabel = 150
  dataTab = {
    datos: { title: 'Datos generales', active: 1 },
    firma: { title: 'Firma', active: 2 }
  }
  sender: Usuario = {} as Usuario
  canModifyPassword = signal<boolean>(false)
  sucursalesList = this.sesion.getSucursales()
  tipoFirmaList = tipoFirmaList
  themesList = themesList
  tipoFirma = 1
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef
  noImage: string = NO_IMAGE
  requeriments: string[] = requirements
  requerimentsClave = signal<string[]>([...requerimentsClave])
  showPassword = false
  passwordVisibility = {
    actual: false,
    nueva: false,
    confirmar: false
  };
  disabledPassword = computed(() => !this.canModifyPassword())
  propiedadesUsuario = propiedadesUsuario
  hasImageLoaded = signal<boolean>(false)
  ngOnInit(): void {
    this._loadUserData()
  }
  private _loadUserData() {
    this.usuarioService.findUserByCodUser(this.sesion.getSession().coduser ?? '').subscribe({
      next: (res) => {
        this.sender = res as Usuario
        this.propiedadesUsuario = {
          ...propiedadesUsuario,
          codigoVendedor: this.sender.propiedad?.codigoVendedor ?? ''
        }
        this._loadFirma()
      }
    })
  }
  private _loadFirma() {
    this.usuarioService.findFirma(this.sender.id_cia, this.sender.coduser, this.tipoFirma).subscribe({
      next: (res) => {
        if (res instanceof Blob && res.size > 0) {
          this.noImage = URL.createObjectURL(res);
          this.hasImageLoaded.set(true);
        } else {
          this.noImage = NO_IMAGE;
          this.hasImageLoaded.set(false);
        }
      },
      error: () => {
        this.noImage = NO_IMAGE;
        this.hasImageLoaded.set(false);
      }
    });
  }
  private _validations(): boolean {
    if (!this.sender.nombres || this.sender.nombres.trim() == '') {
      this.alertErrorService.mostrarModalError('El nombre y apellido es obligatorio')
      return false
    }
    if (!this.sender.cargo || this.sender.cargo.trim() == '') {
      this.alertErrorService.mostrarModalError('El cargo es obligatorio')
      return false
    }
    if (!this.sender.email || this.sender.email.trim() == '') {
      this.alertErrorService.mostrarModalError('El correo electrónico es obligatorio')
      return false
    }
    if (this.sender.email && this.sender.email.trim() != '' && !validateEmail(this.sender.email)) {
      this.alertErrorService.mostrarModalError('El correo electrónico no es válido')
      return false
    }
    if (this.sender.nuevaclave || this.sender.confirmarNuevaClave) {
      if (this.sender.nuevaclave != this.sender.confirmarNuevaClave) {
        this.alertErrorService.mostrarModalError('Las contraseñas no coinciden')
        return false
      }
      if (this.requerimentsClave.length > 0) {
        this.alertErrorService.mostrarModalError('La contraseña no cumple con los requisitos')
        return false
      }
    }
    return true
  }
  onContinuar() {
    if (!this._validations()) return;
    const sender = {
      ...this.sender,
      ruc: '',
      atributos: 0,
      fcreac: '',
      factua: '',
      impeti: 0,
      usuari: '',
      numcaja: 0,
      propiedad: this.propiedadesUsuario,
      swacti: this.sender.activo ? 'S' : 'N',
      rolId: this.sesion.getSession().rolId
    } as Usuario
    this.usuarioService.update(sender).subscribe({
      next: () => {
        this.toast.success('Exito', 'Se actualizaron los datos correctamente')
        this.modalActive.close()
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error)
      }
    })
  }
  processImagen(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return

    const fileSizeInMB = file.size / (1024 * 1024)
    const fileName = file.name.toLowerCase()

    if (fileSizeInMB > 1 || !(file.type == 'image/jpeg' && fileName.endsWith('.jpg'))) {
      this.toast.error('Error', 'La imagen debe ser en formato JPG y no superar 1MB')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      this.noImage = base64

      const objImagen: ImagenBase64 = {
        tipo: 1,
        imagen: base64.replace('data:image/jpeg;base64,', ''),
        formato: 'jpg',
        item: this.tipoFirma
      }

      this._save(objImagen)
    }
    reader.readAsDataURL(file)
  }

  private _save(objImagen: ImagenBase64) {
    this.usuarioService.updateFirma(this.sender.coduser, objImagen)
      .subscribe({
        next: () => {
          this.toast.success('Éxito', 'Firma actualizada correctamente')
          this.hasImageLoaded.set(true)
        },
        error: (err) => {
          this.alertErrorService.mostrarModalError(err.error)
        }
      })
  }
  imageError() {
    this.noImage = NO_IMAGE;
  }
  validatePasswordRequirements(password: string): void {
    const pwd = password;
    const requirements = []
    if (pwd.length < 8) requirements.push(requerimentsClave[0]);
    if (!/[a-z]/.test(pwd)) requirements.push(requerimentsClave[1]);
    if (!/[A-Z]/.test(pwd)) requirements.push(requerimentsClave[2]);
    if (!/\d/.test(pwd)) requirements.push(requerimentsClave[3]);
    if (!/[!@#$%^&*()_+\-=\]{};':"\\|,.<>?]/.test(pwd)) requirements.push(requerimentsClave[4]);
    if (this.sender.confirmarNuevaClave && pwd != this.sender.confirmarNuevaClave) requirements.push(requerimentsClave[5]);
    this.requerimentsClave.set(requirements)
  }
  getValidationClass(campo: string) {
    if (this.sender[campo] == "" || this.sender[campo] == null) {
      return '';
    }
    switch (campo) {
      case 'nuevaclave':
        return this.requerimentsClave().length == requerimentsClave.length
          ? 'success-validation-border'
          : 'error-validation-border';
      case 'confirmarNuevaClave':
        const igualdad = this.sender.nuevaclave == this.sender.confirmarNuevaClave;
        return igualdad
          ? 'success-validation-border'
          : 'error-validation-border';
      case 'email':
        return validateEmail(this.sender.email)
          ? 'success-validation-border'
          : 'error-validation-border';
      default:
        return '';
    }
  }
  togglePassword(field: keyof typeof this.passwordVisibility) {
    this.passwordVisibility[field] = !this.passwordVisibility[field];
  }
  onResetPassword() {
    this.sender.clave = ''
    this.sender.nuevaclave = ''
    this.sender.confirmarNuevaClave = ''
    this.requerimentsClave.set(requerimentsClave)
    this.passwordVisibility = {
      actual: false,
      nueva: false,
      confirmar: false
    }
  }
  onChangeTipoFirma() {
    this._loadFirma()
  }

  onChangeTheme() {
    const themeMap: Record<string, string> = {
      'DEFAULT': 'light',
      'DARK': 'dark',
      'SKYBLUE': 'sky-blue',
      'AMETHYST': 'purple',
      'MATRIX': 'high-contrast-green'
    };
    const mappedTheme = themeMap[this.sender.themes] || 'light';
    this.themeService.setTheme(mappedTheme);
  }

  async onDeleteFirma() {
    const confirmacion = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: '¿Está seguro que desea eliminar la firma?', showTextarea: false })
    if (!confirmacion) return;
    this.usuarioService.deleteFirma(this.sender.coduser, this.tipoFirma).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Firma eliminada correctamente')
        this.noImage = NO_IMAGE
        this.hasImageLoaded.set(false)
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error)
      }
    })
  }
}
