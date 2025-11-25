//definicion schema mongoose para crear objetos "Cliente" que se mapean
// contra documentos de la coleccion clientes de la BBDD mongodb

//OJO!!!! en la def. de las propiedades a mapear en el esquema de mongoose los tipos NO SON TIPOS TYPESCRIPT
// sino los tipos de datos que mongoose utiliza para mapear los documentos de la coleccion de mongodb

import mongoose from 'mongoose';

const esquemaCuenta=new mongoose.Schema(
    {
        email: { type: String, required: true, default:'' },
        password: { type: String, required: true, default:'' },
        fechaCreacionCuenta: { type: Number, required: true },
        cuentaActiva: { type: Boolean, required: true, default:false },
        imagenAvatar: String,
        telefonoContacto: String,
        tipoCuenta: { type: String, required: true, default:'particular' },
    }
)



const esquemaCliente = new mongoose.Schema(
    {
        nombre: { type: String, required: true, default:'' },
        apellidos: { type: String, required: true, default:'' },
        genero: { type: String, required: true, default:'Hombre' },
        cuenta: { type: esquemaCuenta, required: true },
        nifcif: { type: String, required: true, default:'' },
        fechaNacimiento:  Number,
        direcciones: [],
        pedidos:[],
        listaFavoritos:[],
        metodosPago:[],
        opiniones:[],
    } 
);
//el metodo mongoose.model() crea y exporta el modelo ORM de mongoose
//- el primer parametro es el NOMBRE DEL MODELO u objetos de clase a crear( clase Cliente)
//- el segundo parametro es el ESQUEMA mongoose que define la estructura de los documentos mapeados por el modelo
//- el tercer parametro es el NOMBRE DE LA COLECCION de la BBDD mongodb contra la que se mapea el modelo

export default mongoose.model('Cliente', esquemaCliente, 'clientes' );