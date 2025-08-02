const dadosJugador1 = [3, 6, 2, 4, 5, 1, 6, 3, 4, 2, 5, 6, 1, 4, 3];
const dadosJugador2 = [6, 2, 5, 3, 4, 1, 2, 6, 3, 5, 4, 2, 1, 5, 4];

let puntos1 = 0;
let puntos2 = 0;
let turno = 0;
let ganador = "";

while (puntos1 < 20 && puntos2 < 20 && turno < dadosJugador1.length && turno < dadosJugador2.length) {
    puntos1 += dadosJugador1[turno];
    console.log(`Turno ${turno + 1} - Jugador 1: ${dadosJugador1[turno]}, Total: ${puntos1}`);
    if (puntos1 >= 20) {
        ganador = `Jugador 1 gana con ${puntos1} puntos`;
        break;
    }
    puntos2 += dadosJugador2[turno];
    console.log(`Turno ${turno + 1} - Jugador 2: ${dadosJugador2[turno]}, Total: ${puntos2}`);
    if (puntos2 >= 20) {
        ganador = `Jugador 2 gana con ${puntos2} puntos`;
        break;
    }
    turno++;
}

if (!ganador) {
    ganador = "Ninguno, empate";
}

console.log(`\n${ganador}`);

<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>