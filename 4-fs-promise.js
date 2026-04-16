const fs = require("node:fs/promises");

console.log("Leyendo el contenido el primer archivo...");
fs.readFile("./file.txt", "utf-8").then((text) => {
	console.log("Contenido del primer archivo:");
	console.log("=====================");
	console.log(text);
}).catch((err) => {
	console.error("Error al leer el archivo:", err);
});

console.log("Hacer cosas mientras lee el archivo...");

console.log("Leyendo el contenido el segundo archivo...");
fs.readFile("./file2.txt", "utf-8").then((text2) => {
	console.log("Contenido del segundo archivo:");
	console.log("=====================");
	console.log(text2);
}).catch((err) => {
	console.error("Error al leer el segundo archivo:", err);
});
