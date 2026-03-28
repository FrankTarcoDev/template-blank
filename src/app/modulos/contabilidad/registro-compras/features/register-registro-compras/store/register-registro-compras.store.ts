import { computed, inject, Injectable, linkedSignal, signal } from '@angular/core';
import { ClienteResponse } from '@archivos/cliente/mantenimiento/models/cliente-response.model';
import { TDocumento } from '@contabilidad/configuracion/tipo-documento/models/tdocumento';
import { DocumentoRegistroCompras } from '@contabilidad/registro-compras/models/registro-compras-request';
import { calcularTipoCambio } from '@contabilidad/shared/utils/fn-calculate-tcambio';
import { SesionService } from 'core-tsi';
import { allMesesObj, FACTORES } from 'shared-tsi';
import { addDecimalHelper, addInitDecimalHelper } from '@contabilidad/registro-compras/helper/fn-calculos';
import { blurDiasHelper } from '@contabilidad/registro-compras/helper/fn-vencimiento';
import { LOGICA_HEREDA_ORDEN_COMPRA } from '@contabilidad/registro-compras/utils/constantes';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { statusClassFn } from '@contabilidad/registro-compras/utils/statusClassFn';

@Injectable()
export class RegisterRegistroComprasStore {

  private readonly sesion = inject(SesionService)

  sender = signal<DocumentoRegistroCompras>({
    usuari: this.sesion.getCodUser()
  })
  
  detalle = computed(() => this.sender()?.detalle ?? [])
  file = signal<File | null>(null)
  backupFile = signal<File | null>(null)
  cuentaTrigger = signal<string>(null)

  existeStatus = signal<1|2|3>(1)
  valida = computed(() => statusClassFn(this.existeStatus()))

  nameMes = computed(() => allMesesObj[this.sender().mes] ?? '')
  numint = computed(() => `${(this.sender().tipo ?? '')}-${this.sender().docume ?? ''}`)
  enabledReferenciaContable = this.sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)

  numintOC = signal<number>(null)
  numintGui = signal<number>(null)
  haveGuia = computed(() => !!this.numintGui())

  update = computed(() => {
    const { tipo, docume } = this.sender()
    return !!tipo && !!docume
  })

  showUpdateMes = linkedSignal(() => {
    const { situac, asiento } = this.sender()
    return this.update() && !asiento && situac == SITUACIONES.LIBRE
  })
  showHereda = computed(() => {
    const { libro } = this.sender()
    return !this.update() && LOGICA_HEREDA_ORDEN_COMPRA.includes(libro as LibrosContables)
  })

  loadCuentaTdocume(cuenta: any) {
    this.sender.update(current => ({ ...current, cuenta: cuenta.cuenta, descuenta: cuenta.descuenta, disabledCuenta: true }))
  }

  async initFromStorage(fecha: string, tipcam: string, libro: string, periodo: number, mes: number) {
    const tc = +tipcam ? calcularTipoCambio('PEN', tipcam, { tc01: 'tipcam01', tc02: 'tipcam02' }) : { tipcam01: '0.00000', tipcam02: '0.00000' }
    this.sender.update(current => ({
      ...current,
      libro,
      periodo,
      mes,
      moneda: 'PEN',
      asiento: 0,
      femisi: fecha,
      fvenci: fecha,
      dias: 0,
      tipcam,
      ...tc,
      importe: '0.00',
      importe01: '0.00',
      importe02: '0.00',
      igv: '0.00',
      igv01: '0.00',
      igv02: '0.00',
      base: '0.00',
      base01: '0.00',
      base02: '0.00',
      nogravado: '0.00',
      nogravado01: '0.00',
      nogravado02: '0.00',
      isc: '0.00',
      isc01: '0.00',
      isc02: '0.00',
      otrtri: '0.00',
      otrtri01: '0.00',
      otrtri02: '0.00',
      icbper: '0.00',
      icbper01: '0.00',
      icbper02: '0.00'
    }))
  }

  setData(data:DocumentoRegistroCompras) {
    this.sender.update(current => ({...current, ...data}))
  }

  // RELACIONADO CON CLIENTE
  loadFromCliente(p: ClienteResponse) {
    const { tident, dident, codcli, razonc } = p
    this.sender.update(current => ({ ...current, tident, dident, codpro: current.codpro ?? codcli, razon: current.razon ?? razonc, disabledProveedor: true }))
  }

  loadFromTDocumento(td: TDocumento, factor?: number) {
    const { dh, valor, clibro } = td
    this.sender.update(current => ({ ...current, dh, factor: factor ?? valor, libro: clibro ? clibro.split(',')[0] : "" }))
  }

  blurNumero(numero: string) {
    this.sender.update(current => ({ ...current, numero: numero ?? current.numero }))
  }

  _lastMonedaCache: string | null = null
  async changeMoneda(moneda: string, tipcam: string) {
    const tc = calcularTipoCambio(moneda, tipcam, { tc01: 'tipcam01', tc02: 'tipcam02' })
    this.sender.update(current => ({ ...current, moneda, tipcam, ...tc }))
    this._lastMonedaCache = moneda
  }

  async changeFecha(fecha: string, tipcam: string, isOrigen: boolean = false) {
    const moneda = this.sender().moneda
    const tc = calcularTipoCambio(moneda, tipcam, { tc01: 'tipcam01', tc02: 'tipcam02' })

    this.sender.update(current => ({ ...current, fvenci: !isOrigen ? fecha : current.fvenci, dias: !isOrigen ? 0 : current.dias, tipcam: tipcam, ...tc }))
    if (isOrigen) {
      this.sender.update(current => ({ ...current, moneda, tipcam, ...tc }))
    }
  }

  blurDias = (dias: number) => blurDiasHelper(dias, this.sender().femisi, this.sender)
  addDecimal = (type?: string) => addDecimalHelper(this.sender, type)
  addInitDecimal = () => addInitDecimalHelper(this.sender)

  setPeriodoMes(periodo: number, mes: number) {
    this.sender.update(current => ({ ...current, periodo, mes }))
  }

  setShowUpdateMes(show: boolean) {
    this.showUpdateMes.set(show)
  }

  setNumintOC = (numint: number) => this.numintOC.set(numint)
  setNumintGui = (numint: number) => this.numintGui.set(numint)

  setFile = (file: File | null) => {
    this.file.set(file)
    this.backupFile.set(file)
  }

  removeFile = () => {
    this.file.set(null)
    this.backupFile.set(null)
  }
}
