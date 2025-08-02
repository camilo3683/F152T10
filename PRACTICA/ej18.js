const materias = [
    { nombre: "Matemáticas", nota: 8.5, peso: 4 },
    { nombre: "fisica", nota: 7.2, peso: 3 },
    { nombre: "quimica", nota: 9.0, peso: 3 },
    { nombre: "Literatura", nota: 6.8, peso: 2 }
];

let materiasAprobadas = 0;
let sumaNotas = 0;
let sumaPesos = 0;
for (let i = 0; i < materias.length; i++) {
    const materia = materias[i];
    if (materia.nota >= 6) {
        materiasAprobadas++;
        sumaNotas += materia.nota * materia.peso;
        sumaPesos += materia.peso;
    }

const promedioPonderado = sumaNotas / sumaPesos;
console.log(`Materias aprobadas: ${materiasAprobadas}`);    
console.log(`Promedio ponderado: ${promedioPonderado.toFixed(2)}`);
console. log(`Materias no aprobadas: ${materias.length - materiasAprobadas}`);
for (let n = 2; n < 30; n++) {
    let suma = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            suma += i;
        }
    }
    if (suma === n) {
        console.log(`${n} es un número perfecto`);
    }
}
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>
}
