import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const accesoRutasGuard: CanActivateFn = (route, _state) => {

  const router = inject(Router)
  const requiredAccess = route.data['accesoRequerido']
  // const hasAccess = Array.isArray(requiredAccess) ? accesos.some(acceso => requiredAccess.includes(acceso.codacc))
  // : accesos.some(acceso => acceso.codacc == requiredAccess);
  const hasAccess = true

  if (!hasAccess) {
    router.navigate(['/dashboard'])
    return false
  }
  return true;

}
