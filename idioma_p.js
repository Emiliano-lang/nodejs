const fs = require("fs");

const frase = fs.readFileSync(0, "utf8").replace(/^\uFEFF/, "").replace(/\r?\n$/, "");
const vocales = "aeiouAEIOUáéíóúÁÉÍÓÚüÜ";

let traduccion = "";

for (let i = 0; i < frase.length; i++) {
  const letra = frase.charAt(i);

  if (vocales.includes(letra)) {
    traduccion += letra + "p" + letra.toLowerCase();
  } else {
    traduccion += letra;
  }
}

console.log(traduccion);
