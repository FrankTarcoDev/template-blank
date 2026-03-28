# REGISTRO DE RETENCIÓN

 - Se cargan los defectos
 * Serie [docdef] solo si un item tiene la propiedad en "TRUE"
 * Cuenta retención FACTOR [cuentaDeRetencionPorDefecto] - Luego se busca en el plan de cuentas para completar la información
 * Cuenta IGV FACTOR [cuentaIGVDeRetencionPorDefecto] - Lueg se busca en el plan de cuentas para completar la información
 
 * La lista de series depende de si es Extemporaneo o no 
  - SI ES EXTEMPORANEO USA TODAS LAS SERIES SIN EXCLUIR
  - SI NO ES EXTEMPORANEO USA SOLO LAS SERIES QUE TENGAN EL CAMPO [docelec] EN TRUE.

 
 Si es Extemporaneo se acepta el campo Numero, caso contrario siempre es NULL.
