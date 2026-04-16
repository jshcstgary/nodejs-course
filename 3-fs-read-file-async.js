const fs = require("node:fs");

console.log("Leyendo el contenido el primer archivo...");
fs.readFile("./file.txt", "utf-8", (err, text) => {
	if (err) {
		console.error("Error al leer el archivo:", err);

		return;
	}

	console.log("Contenido del primer archivo:");
	console.log("=====================");
	console.log(text);
});

console.log("Hacer cosas mientras lee el archivo...");

console.log("Leyendo el contenido el segundo archivo...");
fs.readFile("./file2.txt", "utf-8", (err, text2) => {
	if (err) {
		console.error("Error al leer el segundo archivo:", err);

		return;
	}

	console.log("Contenido del segundo archivo:");
	console.log("=====================");
	console.log(text2);
});
