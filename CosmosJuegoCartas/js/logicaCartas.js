//Comprobaciones de las cartas en el sistema solar para ver si se pueden destruir o no
//Funciones características de las cartas, como fusion de estrellas, cartas de vida, agujeros negros, etc
import {cartas, cartasEstrella, CartaEstrellaAzul, CartaEstrellaRoja, CartaEstrellaAmarilla} from "./cartas.js";
import {entregarCarta,obtenerCarta} from "./accionesJugador.js";

function comprobarOrbita(carta, numeroOrbita,jugador) {
    // Obtener la posición de la carta en el sistema solar del jugador
    const posCartaSistema = jugador.sistemaSolar.findIndex(([cartaSistema, orbita]) => cartaSistema === carta && orbita === numeroOrbita);

    // Verificar si hay cartas en órbitas exteriores a la seleccionada
    for (let i = posCartaSistema + 1; i < jugador.sistemaSolar.length; i++) {
        if (jugador.sistemaSolar[i][0] !== null) {
            return false; // Hay cartas en órbitas exteriores
        }
    }

    return true; // No hay cartas en órbitas exteriores
}

//Función para comprobar que cierta carta se pueda poner en la órbita o no
function orbitaAdecuada(jugador,posicion,orbita) {
    const carta = jugador.cartas[posicion];
    const tipoCarta = carta.tipo;

    // Verificar si el tipo de carta que tiene se puede colocar en esa órbita
    if (orbita > 0 && tipoCarta == "planeta"){
        return true; 
    } else if (orbita == 0 && tipoCarta == "estrella"){
        return true;
    } else {
        return false;
    }
}

//Función para fusionar dos estrellas en una, al darle al botón de fusionar
function fusionarEstrellas(jugadorActual, carta1,carta2){
    var cartaFusion = NaN;
    var fusionada = false;
    if (carta1.carta.tipoEstrella == "estrellaAzul" && carta2.carta.tipoEstrella == "estrellaAzul"){
        //cartaFusion = new CartaAgujeroNegro();
        alert("Ahora tienes un agujero negro");
        fusionada = true;
    }else if (carta1.carta.tipoEstrella == "estrellaRoja" && carta2.carta.tipoEstrella == "estrellaRoja"){
        cartaFusion = new CartaEstrellaAzul();
        alert("Ahora tienes una estrella azul");
        fusionada = true

    } else if (carta1.carta.tipoEstrella == "estrellaAmarilla" && carta2.carta.tipoEstrella == "estrellaAmarilla"){
        cartaFusion = new CartaEstrellaRoja();
        alert("Ahora tienes una estrella roja");
        fusionada = true
    } else {
        alert("No son cartas compatibles! Coloca dos cartas de estrella iguales");
        fusionada = false
    }

    //Entregar las cartas fusionadas y obtener la carta resultado de la fusión

    // Obtener las posiciones como números
    const posicion1 = Number(carta1.posicion);
    const posicion2 = Number(carta2.posicion);

    // Ordenar las posiciones de mayor a menor
    const posiciones = [posicion1, posicion2].sort((a, b) => b - a);

    // Eliminar las dos cartas del mazo
    posiciones.forEach(posicion => {
        entregarCarta(jugadorActual, posicion);
    });

    console.log("Cartas entregadas");

    // Añadir la nueva carta al mazo
    obtenerCarta(jugadorActual, cartaFusion);

    console.log("Carta obtenida");
        
    return fusionada 
}

export { comprobarOrbita, orbitaAdecuada,fusionarEstrellas };