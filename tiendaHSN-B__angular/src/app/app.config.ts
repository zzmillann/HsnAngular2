import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

//definicion del modulo de inyeccion de dependencias de angular
//objetos compartidos en toda la aplicacion
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), //<--- defincion del servicio de rutas de angular: "Router"
    provideHttpClient(), //<-- habilita servicio HttpClient para llamadas HTTP a backends para poder ser inyectado
  ]
};
