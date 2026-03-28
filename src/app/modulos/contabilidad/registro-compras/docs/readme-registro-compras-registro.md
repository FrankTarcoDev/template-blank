El codigo del proveedor cargar informacion como el Tipo Documento, Nro documento, Defectos para el registro de compras de las clases [1,2,3,4,5,6,7], y tambien asignar el defecto para la detracción.


---------

Cada seleccion de un comprobante, se carga por defecto las propiedades Libro [clibro], Factor (I.G.V) [valor], DH [dh], Lista de IGV [factor] , completaCadena [clase71Vstrg] (Se usa para definir el texto a completar en el Numero), completaNumero [clase71Ventero] (Se usa para definir la cantidad de caracteres a completar en el Numero), 
enabledDocori [rinfadi] debe ser 'S' para que obligue a registrar el documentos origen.

Tambien con el documento - codigo de proveedor y moneda se busca la cuenta, sin la combinación de esos 3 campos no hace efecto.

Logica para retención.
Esta solo aplica para los Tipos de documento 
RECIBO_HONORARIOS, FACTURA_SEGUNDA_CATEGORIA

-----------


Los dias se calculan en base a la diferencia de la Fecha de Emisión y Fecha de Vencimiento.
La fecha de vencimiento no puede ser menor a la fecha de emisión

-----------------


Cada cambio de moneda, hace que se calcule nuevamente el tipo de cambio, y tambien vuelve a buscar la cuenta configurada por el proveedor.

-----------------

La detraccion se activa cuando el Regimen es [Detracción (2) , Autodetracción (3)]

-----------------

FACTORES USADOS PARA CARGAR LAS LISTAS PARA EL REGISTRO DE DETRACCION

FACTOR_TASA_DETRACCION = 64
FACTOR_OPERACION = 300
FACTOR_BYS = 301

---------------

LA TASA DE DETRACCION CADA QUE CAMBIE, RECALCULA EL IMPORTE DE DETRACCIÓN SEGUN SU PROPIEDAD (VREAL)

----------------

LA CUENTA ALTERNATIVA SE CARGA EN BASE A LA CONFIGURACION DE LAS CUENTAS ALTERNATIVAS DE LA CUENTA DE GASTO.

----------------

LA REFERENCIA CONTABLE SE ACTIVA CON EL FACTOR POR EMPRESA (REFERENCIA CONTABLE).

ESTO HACE QUE SE OBLIGATORIO EL CODCLIR (INTERLOCTOR) Y CODENV (SEDE).



