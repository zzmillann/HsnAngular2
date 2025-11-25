import { CanActivateFn } from '@angular/router';

export const checkTokenGuard: CanActivateFn = (route, state) => {
  //los guards pueden devolver:
  //boolean (true/false)
  //un observable de boolean | Promise<boolean>

  //tendriamos que inyectar el servicio de acceso al state-global y comprobar si hay token de acceso 
  //accessToken + refreshToken devuelvo true <---- activo la ruta , si no hay token devuelvo false <---- no activo la ruta
  return true;
};
