import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RegistroFlujoCaja } from '@contabilidad/modals/models/flujo-caja.model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { MdGenericoComponent, InputComponent, AlertErrorService } from "ng-components-tsi";
import { formatFloat, sumarValores } from 'shared-tsi';

@Component({
  selector: 'app-md-dividir-monto',
  imports: [MdGenericoComponent, InputComponent, DecimalPipe],
  templateUrl: './md-dividir-monto.component.html',
  styles: ``
})
export class MdDividirMontoComponent {

  data: RegistroFlujoCaja = null
  cantidad: number = 0
  moneda:string = ''
  conceptos = signal<RegistroFlujoCaja[]>([])
  importeFaltante = signal<number>(0)

  private readonly alertError = inject(AlertErrorService)
  private readonly modalService = inject(NgbActiveModal)

  ngOnInit() {
    this.importeFaltante.set(this.data?.importe)
    this.conceptos.set(
      Array.from({ length: this.cantidad }, () => ({
        ...this.data,
        importe: 0,
        impor01: 0,
        impor02: 0
      }))
    )
  }

  recalcular = () => {
    const lista = this.conceptos()
    
    let suma = 0
    let indiceVacio: number | null = null
    let camposVacios = 0

    lista.forEach((item, i) => {
      const valor = Number(item.importe)
      if (!valor || valor == 0) {
        camposVacios++
        if (indiceVacio === null) {
          indiceVacio = i
        }
      } else {
        suma += valor
      }
    })

    const faltante = this.data.importe - suma

    if (camposVacios == 1 && faltante > 0 && indiceVacio != null) {
      lista[indiceVacio].importe = formatFloat(faltante)
      this.importeFaltante.set(0)
    } else {
      this.importeFaltante.set(faltante)
    }
    this.conceptos.set([...lista])
  }

  validar() {
    if (this.importeFaltante() !== 0) {
      const message = this.importeFaltante() < 0 ? 'Debe dividir correctamente los montos hasta llegar a 0' : 'Debe completar los montos hasta equilibrar el resultado'
      this.alertError.mostrarModalError(message)
      return false
    }

    for (const item of this.conceptos()) {
      if (!item.importe || item.importe <= 0) {
        this.alertError.mostrarModalError('Todos los importes deben ser mayores a 0')
        return false
      }
    }
    return true
  }

  save() {
    if (!this.validar()) return
    const importes = this.conceptos().map(item => item.importe)
    const porcentajes = this.distribuirPagoProporcional(importes)
    const resultado = this.mapResultado(this.conceptos(), porcentajes)

    const importesList = this.moneda == 'USD' ? resultado.map(item => item.impor01) : resultado.map(item => item.impor02)
    
    const importeTotal = this.moneda == 'USD' ? this.data.impor01 : this.data.impor02
    const sumarImportes = formatFloat(sumarValores(importesList))
    const sobrante = importeTotal - sumarImportes 

    if(sobrante !== 0){
      if(this.moneda == 'USD'){
        resultado[resultado.length - 1].impor01 = resultado[resultado.length - 1].impor01 + sobrante
      }
      else{
        resultado[resultado.length - 1].impor02 = resultado[resultado.length - 1].impor02 + sobrante
      }
    }

    this.modalService.close(resultado)
  }

  
  mapResultado = (lst:RegistroFlujoCaja[], porcentajes: number[]): RegistroFlujoCaja[] => {
    const soles = this.moneda == 'PEN' 
    const {impor01, impor02} = this.data
    return lst.map((item, i) => {
      const porcentaje = porcentajes[i]
      const importe = formatFloat(item.importe)
      const importe01 = soles ? importe : formatFloat((impor01 * (porcentaje / 100)))
      const importe02 = soles ? formatFloat((impor02 * (porcentaje / 100))) : importe
      return {
        ...item,
        importe,
        impor01: importe01,
        impor02: importe02
      }
    })
  }

  distribuirPagoProporcional(montos:number[]):number[] {  
    const total = montos.reduce((acc, deu) => acc + deu, 0);
    return montos.map(recibo => (recibo / total) * 100);
  }
}
