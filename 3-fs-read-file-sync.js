const fs = require("node:fs");
// const promisify = require("node:util");
// const readFileAsync = promisify.promisify(fs.readFile);

console.log("Leyendo el contenido el primer archivo...");
const text = fs.readFileSync("./file.txt", "utf-8");

console.log("Contenido del primer archivo:");
console.log("=====================");

console.log(text);

console.log("Hacer cosas mientras lee el archivo...");

console.log("Leyendo el contenido el segundo archivo...");
const text2 = fs.readFileSync("./file2.txt", "utf-8");
console.log("Contenido del segundo archivo:");
console.log("=====================");
console.log(text2);
