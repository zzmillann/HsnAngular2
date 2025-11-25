import { Routes } from '@angular/router';
import { Registro } from './componentes/zonaCliente/Registro/registro';
import { Login } from './componentes/zonaCliente/Login/login';
import { Productos } from './componentes/ZonaTienda/Productos/productos';
import { checkTokenGuard } from './guards/check-token-guard';

//en los objetos Routes definimos las rutas de navegacion de la aplicacion
//-path: ruta relativa que se añade a la url base de la aplicacion
//-component: componente que se carga cuando se navega a esa ruta
//-loadComponent: para lazy loading de componentes (carga perezosa)
//-children: rutas hijas para definir rutas anidadas
//redirectTo: redirecciona a otra ruta



//dos propiedades opcionales muy poderosas son:
// -resolve: para cargar datos antes de activar la ruta (ejemplo: cargar detalles de un producto desde un backend)
//-canActivate , canActivatechild , canload : para proteger rutas y controlar el acceso (ejemplo: solo usuarios autenticados pueden acceder a ciertas rutas)



export const routes: Routes = [

    {path: 'Cliente',
        children: [
            //si lo dejas asi recarga la zona cliente nada mas arrancar la aplicacion aunque no se esten utilizando esas rutas
            //puedes evitar esto si usas lazy loading (carga perezosa que significa que solo se cargan los modulos cuando se accede a ellos)
            {path: 'Registro' , loadComponent: () => import('./componentes/zonaCliente/Registro/registro').then(m => m.Registro)},
            {path: 'Login' , loadComponent: () => import('./componentes/zonaCliente/Login/login').then(m => m.Login)},
            {path: 'Cuenta', 
                canActivate:[checkTokenGuard], //aqui se pueden poner guards para proteger la ruta
                children: [
                //rutas hijas de la zonaCuenta/Panel de lcliente : mis datos , mis direcciones , mis pedidos , ... 
                {path: 'MisDatos' , loadComponent: () => import('./componentes/zonaCliente/Cuenta/MisDatos/mis-datos').then(m => m.MisDatos)},
            ]}
        ]
    },
    {path: 'Tienda',
        children: [
            {path: 'Productos/:pathCategoria', component: Productos, resolve: { productosResolver: import('./resolvers/productos-resolver').then(m => m.productosResolver) }},  
        ]
    }
];
