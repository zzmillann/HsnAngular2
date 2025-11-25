"use strict";
//definicion schema mongoose para crear objetos "Cliente" que se mapean
// contra documentos de la coleccion clientes de la BBDD mongodb
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//OJO!!!! en la def. de las propiedades a mapear en el esquema de mongoose los tipos NO SON TIPOS TYPESCRIPT
// sino los tipos de datos que mongoose utiliza para mapear los documentos de la coleccion de mongodb
const mongoose_1 = __importDefault(require("mongoose"));
const esquemaCuenta = new mongoose_1.default.Schema({
    email: { type: String, required: true, default: '' },
    password: { type: String, required: true, default: '' },
    fechaCreacionCuenta: { type: Number, required: true },
    cuentaActiva: { type: Boolean, required: true, default: false },
    imagenAvatar: String,
    telefonoContacto: String,
    tipoCuenta: { type: String, required: true, default: 'particular' },
});
const esquemaCliente = new mongoose_1.default.Schema({
    nombre: { type: String, required: true, default: '' },
    apellidos: { type: String, required: true, default: '' },
    genero: { type: String, required: true, default: 'Hombre' },
    cuenta: { type: esquemaCuenta, required: true },
    nifcif: { type: String, required: true, default: '' },
    fechaNacimiento: Number,
    direcciones: [],
    pedidos: [],
    listaFavoritos: [],
    metodosPago: [],
    opiniones: [],
});
//el metodo mongoose.model() crea y exporta el modelo ORM de mongoose
//- el primer parametro es el NOMBRE DEL MODELO u objetos de clase a crear( clase Cliente)
//- el segundo parametro es el ESQUEMA mongoose que define la estructura de los documentos mapeados por el modelo
//- el tercer parametro es el NOMBRE DE LA COLECCION de la BBDD mongodb contra la que se mapea el modelo
exports.default = mongoose_1.default.model('Cliente', esquemaCliente, 'clientes');
//# sourceMappingURL=Cliente.js.map