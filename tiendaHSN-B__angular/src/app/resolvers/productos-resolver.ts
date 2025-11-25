import { ResolveFn } from '@angular/router';
import IProducto from '../modelos/IProducto';
import { ServAPINode } from '../servicios/serv-apinode';
import { inject } from '@angular/core';

export const productosResolver: ResolveFn<Array<IProducto[]|[]>> = (route, state) => {

//inyectamos el servicio para hacer peticiones a nodejs



  const fetchNode = inject(ServAPINode);

  const categoria = route.paramMap.get('pathCategoria');

  // devolvemos un observable (Angular lo soporta)


  return [];
};
