/**
 * Servidores Web y patrones de Arquitectura
 * */
/** 
Objetivos de aprendizaje:
✓ Distinguir entre servidor de hardware y de software comprendiendo cómo interactúan para proveer servicios en una red.
✓ Identificar tipos de servidores especializados como los de bases de datos, archivos y servidores web, analizando sus aplicaciones prácticas.
✓ Comprender el funcionamiento de los servidores web y su rol procesando solicitudes HTTP mediante servicios de hosting.
✓ Contrastar patrones de arquitectura analizando las diferencias y casos de uso entre el modelo MVC (Modelo-Vista-Controlador) y API REST.
 */
/**
 * TEMARIO:
1. Servidores
     ● ¿Qué es un servidor?
     ● ¿Cómo funciona un servidor?
     ● Tipos de Servidores
     ● Servidores Web
     ● Alojamiento y Hostings
2. Patrones de Arquitectura
3. MVC vs API Rest
 */

import express from 'express';

const app = express();

const productos = [
     { id: 1, nombre: "Producto 1", precio: 100 },
     { id: 2, nombre: "Producto 2", precio: 200 },
     { id: 3, nombre: "Producto 3", precio: 300 },
];

app.get('/', (req, res) => {
     res.send("Hola mundo ♥");
});
 /** 
app.get('/productos', (req, res) => {
     res.send("Lista de productos");
});*/

app.get('/productos', (req, res) => {
     res.send(productos);
});

app.get('/productos/:id', (req, res) => {
     res.send(`Producto ${req.params.id}`);
});


/**
 * Milddware: es una función que se ejecuta antes de la función que maneja la ruta, y puede modificar la solicitud o la respuesta.
 * Se pueden usar para autenticar usuarios, validar datos, manejar errores, etc.
 * Se pueden usar para proteger rutas, por ejemplo, para que solo los usuarios autenticados puedan acceder a ciertas rutas.
 * Se pueden usar para validar datos, por ejemplo, para asegurarse de que los datos enviados por el cliente sean correctos antes de procesarlos.
 * Se pueden usar para manejar errores, por ejemplo, para capturar errores y enviar una respuesta adecuada al cliente.
 */

/** Middleware global: loguea el método y la URL de cada petición entrante */
app.use((req, res, next) => {
     console.log(req.method, req.url);
       //          "GET"   "/productos"
     next()
});

/** Middleware para manejar rutas no encontradas */
app.use((req, res, next) => {
     res.send("No encontrado");
});

app.listen(3000, () => console.log("http://localhost:3000"));