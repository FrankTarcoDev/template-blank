
// export const checkAccion = (alertService:AlertService,variable:string, event?: KeyboardEvent | Event, type?: string) => {

//     if (type == 'codigo') {
//         if(!variable || variable.length < 2){
//           return alertService.nuevoToaster({
//             icon: 'error',
//             texto: 'Debe almenos 2 digitos de la cuenta a buscar',
//           });
//         }
//         return 'codigo'
//        }
  
//       if (event instanceof KeyboardEvent) {
//         if (event.key == 'Enter') {
//           event.preventDefault();
//         }
//       }
//       if (!variable || variable.length < 3) {
//         return alertService.nuevoToaster({
//           icon: 'error',
//           texto: 'Debe ingresar 3 caracteres como minimo',
//         });
//       }
  
//       return 'descri';

// }

// export const habilitarBusqueda = (alertService:AlertService,variable: string, disabledFlag: boolean, limpiarFn: () => void, opemModalFn: () => void) => {

//       if (disabledFlag) {
//         limpiarFn()
//         return false;
//       }
      
//       if (!variable || variable.length < 3) {
//         alertService.nuevoToaster({ 
//           icon: 'error', 
//           texto: 'Debe ingresar 3 caracteres como mínimo' 
//         });
//         return false;
//       }
    
//       opemModalFn();
//       return false;
// }

// export const habilitarBusquedaCodigo = (disabledFlag: boolean, limpiarFn: () => void, opemModalFn: () => void) => {

//   if (disabledFlag) {
//     limpiarFn()
//     return false;
//   }

//   opemModalFn();
//   return false;
// }

// export const checkAccionV2 = (alertService:AlertService,variable:string, event?: KeyboardEvent | Event, type?: string) => {

//     if (type == 'codigo') {
//       return 'cod'
//     }

//     if (event instanceof KeyboardEvent) {
//       if (event.key == 'Enter') {
//         event.preventDefault();
//       }
//     }
//     if (!variable || variable.length < 3) {
//       return alertService.nuevoToaster({
//         icon: 'error',
//         texto: 'Debe ingresar 3 caracteres como minimo',
//       });
//     }

//     return 'descri';

// }