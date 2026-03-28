import { ArchivoBase64 } from "../../models/adjuntos/archivo-base-64"

export function obtenerArchivoBase64(event: Event, maxSizeMB = 10): Promise<ArchivoBase64 | null> {
    return new Promise((resolve, reject) => {
      const input = event.target as HTMLInputElement
      if (!input.files || input.files.length == 0) {
        resolve(null)
        return
      }

      const file = input.files[0]
      if (file.size > maxSizeMB * 1024 * 1024) {
        reject(new Error('FILE_TOO_LARGE'))
        return
      }

      const lector = new FileReader()
      lector.onload = () => {
        resolve({
          nombre: file.name.toLowerCase(),
          formato: file.type,
          base64: lector.result as string
        })
      }
      lector.onerror = () => reject(lector.error)
      lector.readAsDataURL(file)
    })
  }

  export function mapBase64ToFile(file: File, maxSizeMB = 10): Promise<ArchivoBase64 | null> {
    return new Promise((resolve, reject) => {
      if (file.size > maxSizeMB * 1024 * 1024) {
        reject(new Error('FILE_TOO_LARGE'))
        return
      }
      const lector = new FileReader()
      lector.onload = () => {
        resolve({
          nombre: file.name.toLowerCase(),
          formato: file.type,
          base64: lector.result as string
        })
      }
      lector.onerror = () => reject(lector.error)
      lector.readAsDataURL(file)
    })
  }