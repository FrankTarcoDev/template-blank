export const printPDF = (data: Blob) => {
  let download = window.URL.createObjectURL(data)
  window.open(download, '_blank')
}

export const printPDFv2 = (data: any) => {
  const blob = new Blob([data], { type: 'application/pdf' });
  let download = window.URL.createObjectURL(blob)
  window.open(download, '_blank')
}

export const downloadDocument = (data: Blob, title: string) => {
  let download = window.URL.createObjectURL(data)
  let link = document.createElement('a')
  link.href = download
  link.download = title
  link.click()
}

export function errorImpresion(error: Blob, callback: (result: string) => void): void {
  error.text()
    .then(text => {
      callback(text)
    })
    .catch(() => {
      callback('Sin resultados')
    })
}