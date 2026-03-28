import { Component, input, inject, computed } from '@angular/core';
import { ImagenBase64 } from '../../models/imagenBase64.model';
import { ButtonComponent, handleResource, ToastService } from 'ng-components-tsi';
import { NgClass } from '@angular/common';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';

@Component({
  selector: 'app-tab-articulo-imagen',
  imports: [NgClass, ButtonComponent],
  templateUrl: './tab-articulo-imagen.component.html',
  styleUrls: ['./tab-articulo-imagen.component.scss']
})

export class TabArticuloImagenComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly toast = inject(ToastService)

  isConsult = input<boolean>(false)

  sender = input<any>(null)

  codart = computed(() => this.sender()?.codart)

  rxImagenes = handleResource(() => this.articuloDetalleService.findImagenes(this.sender().tipinv, this.sender().codart), this.codart)
  lstImagenes = computed(() => {
    const res = this.rxImagenes.value()
    return Array.isArray(res) ? res.map(url => `${url}&t=${Date.now()}`) : []
  })

  requeriments: string[] = [
    'Formato : JPG',
    'Peso máximo : 1Mb',
    'Ancho recomendado : 600px',
    'Largo recomendado : 400px'
  ]

  noImage: string = 'assets/images/noimage.png'

  processImagen(file: File) {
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
      const sender: ImagenBase64 = {
        tipo: this.sender().tipinv,
        imagen: base64.replace('data:image/jpeg;base64,', ''),
        formato: 'jpg'
      }
      this.save(sender)
    }
    reader.readAsDataURL(file)
  }

  save(objImagen: ImagenBase64) {
    this.articuloDetalleService.saveImagen(this.sender().tipinv, this.sender().codart, objImagen)
      .subscribe(() => { this.reload() })
  }

  delete(index: number) {
    const codigo = this.getCode(this.lstImagenes()[index])
    this.articuloDetalleService.deleteImagen(this.sender().tipinv, this.sender().codart, +codigo).subscribe(() => this.reload())
  }

  getCode(linkImagen: string): string { return linkImagen.split('/')[11].split('?')[0] }

  reload() {
    this.rxImagenes.reload()
    this.imageError()
  }

  imageError() {
    this.noImage = 'assets/images/noimage.png'
  }
}
