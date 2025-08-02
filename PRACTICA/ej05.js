const palabra = "programacion";
const vocales = ["a", "e", "i", "o", "u"];
let contadorVocales = 0;
for (let i = 0; i < palabra.length; i++) {
    if (vocales.includes(palabra[i].toLowerCase())) {
        contadorVocales++;
    }
}  
console.log(`La palabra "${palabra}" tiene ${contadorVocales} vocales.`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>