const texto = "JavaScript es un lenguaje de programacion muy popular";
let palabras = 1; // Empezamos con 1 porque si hay texto, hay al menos 1 palabra

// Contar espacios para determinar número de palabras
for (let i = 0; i < texto.length; i++) {
    if (texto[i] === " ") {
        palabras++;
    }
}

console.log("El texto tiene", palabras, "palabras");
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>