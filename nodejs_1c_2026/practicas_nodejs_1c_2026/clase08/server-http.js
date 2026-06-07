/**
 * CREAR SERVIDOR NATIVO EN NODE
 */
/**
 * node tiene un modulo llamado http, viene pre isntalado, es un modulo nativo.
 * 
 */

const http = require('http');
const server = http.createServer((request,response) => {
          response.end("Hola mundo");

});

server.listen(3000, () => console.log("http://localhost:3000"));