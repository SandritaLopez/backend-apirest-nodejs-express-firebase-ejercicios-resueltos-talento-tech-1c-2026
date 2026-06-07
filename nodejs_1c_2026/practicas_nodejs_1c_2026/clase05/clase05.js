const [, , comando, dato] = process.argv;

if (comando === "GET") {
  console.log("Toma un dato");

} else if (comando === "POST") {
  console.log(`Recibimos ${dato} satisfactoriamente`);

} else if (comando === "PUT") {
  console.log(`Modificamos el item con id: ${dato} satisfactoriamente`);

} else if (comando === "DELETE") {
  console.log(`El item con el id: ${dato} se eliminó con éxito`);

} else {
  console.log("Comando no reconocido");
}