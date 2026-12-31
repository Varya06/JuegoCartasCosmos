//CERRAR LA FILA DE CARTAS AL PULSAR EL BOTÓN CON LA FLECHA 
//O VOLVER A ABRIRLA
import {destruirCartaSistema, destruirCartaErrante, entregarCarta, 
    obtenerCarta} from "./accionesJugador.js";
import {jugadores} from "./logicaPartida.js";
import { interfazCartas } from "./interfazCartas.js";
import { comprobarOrbita, fusionarEstrellas } from "./logicaCartas.js";

const boton = document.getElementById("botonCartas");
const botonSistemaSolar = document.getElementById("botonVerSistema");
const panel = document.getElementById("cartasJugador");

boton.addEventListener("click", () => {

    panel.classList.toggle("oculto");

    if (panel.classList.contains("oculto")) {
        boton.textContent = "▲";
    } else {
        boton.textContent = "▼";
    }

});

botonSistemaSolar.addEventListener("click", () => {

    abrirSistemaSolar();
});


let cartaSeleccionada = null; // Variable para almacenar la carta seleccionada
let orbitaCartaSeleccionada = null; // Variable para almacenar el número de órbita de la carta seleccionada
let cartaSeleccionadaErrante = null; 
let comprobacionOrbita = false; // Variable para almacenar el resultado de la comprobación de órbita

//Para poder consultar el que cartas tiene el sistema solar del otro jugador, y poder atacar una de sus cartas
function abrirSistemaSolar() {
    const panelSistemaSolar = document.getElementById("panelSistemaSolar");
    panelSistemaSolar.classList.toggle("oculto");


    if (panelSistemaSolar.classList.contains("oculto")) {
        botonSistemaSolar.textContent = "Sistemas solares";
    } else {
        botonSistemaSolar.textContent = "Cerrar sistemas solares";
        panelSistemaSolar.innerHTML = `<h2>SISTEMAS SOLARES</h2>
        <h3>Cartas del sistema solar del otro jugador:</h3>`;

        jugadores.find(jugador => !jugador.turno).sistemaSolar.forEach(elemento => {

            // Obtener la carta y su número de órbita
            const carta = elemento[0];
            const numeroOrbita = elemento[1];

            const cartaElemento = document.createElement("img");
            cartaElemento.src = carta.imagen;
            cartaElemento.id = "cartaAdversario";

            // Guardar el elemento HTML de la carta
            carta.elementoHTML = cartaElemento;

            // Guardar el número de órbita en la imagen
            cartaElemento.dataset.orbita = numeroOrbita;

            panelSistemaSolar.appendChild(cartaElemento);

            //Acciones realizadas al mover el ratón o seleccionarlas 
            cartaElemento.addEventListener("mouseover", () => {
                //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                cartaElemento.style.backgroundColor = "purple";
                cartaElemento.style.color = "white";
            });
            cartaElemento.addEventListener("mouseout", () => {
                //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                cartaElemento.style.backgroundColor = "transparent";
                cartaElemento.style.color = "black";
            });
            cartaElemento.addEventListener("click", () => {
                //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                cartaElemento.style.backgroundColor = "green";
                cartaElemento.style.color = "white";

                //Comprobar si dicha carta puede ser seleccionada, o aún no se puede destruir 
                //porque aún quedar cartas en las órbitas exteriores a la suya 
                if (comprobarOrbita(carta, numeroOrbita, jugadores.find(jugador => !jugador.turno))) {
                    comprobacionOrbita = true; 
                    cartaSeleccionada = carta; // Almacena la carta seleccionada
                    orbitaCartaSeleccionada = numeroOrbita; // Almacena el número de órbita de la carta seleccionada
                    alert("Puedes destruir esta carta");
                    console.log("Carta seleccionada: " + cartaSeleccionada.tipoEstrella); // Muestra la carta seleccionada en la consola
                } else{
                    comprobacionOrbita = false;
                    alert("Aún quedan cartas en órbitas exteriores a la seleccionada, no se puede destruir");
                    console.log("Aún quedan cartas en órbitas exteriores a la seleccionada, no se puede destruir");
                }
               
            });
            //panelSistemaSolar.innerHTML += "<p>" + carta.tipoEstrella + "</p>";
        });

        const botonAtacar = document.createElement("button");
        botonAtacar.id = "botonAtacarCarta";
        botonAtacar.textContent = "Atacar carta";

        const jugador = jugadores.find(jugador => jugador.turno);
        const jugador2 = jugadores.find(jugador => !jugador.turno);
        const cartasErrantes = jugador.errantes;

        let vecesBotonAtacar = 0;


        botonAtacar.addEventListener("click", () => {

            vecesBotonAtacar += 1;

            // Actualiza el texto del botón según si está abierta la ventana o no
            if (vecesBotonAtacar % 2 === 0) {
                botonAtacar.textContent = "Atacar carta";
            } else {
                botonAtacar.textContent = "Cerrar errantes";
            }


            const panelErrantes = document.getElementById("panelErrantes");
            panelErrantes.classList.toggle("oculto");

            // Aquí se abre una ventana para seleccionar la carta errante que se va a usar para atacar
            if (cartasErrantes.length === 0) {
                alert("No tienes cartas errantes para atacar.");
            } else {

                if (!panelErrantes.classList.contains("oculto")) {
                    panelErrantes.innerHTML = '<h3>Cartas errantes listas para atacar:</h3>';
                    jugadores.find(jugador => jugador.turno).errantes.forEach(carta => {
                        const cartaErrante = document.createElement("img");
                        cartaErrante.src = carta.imagen;
                        cartaErrante.id = "cartaAdversario";

                        carta.elementoHTML = cartaErrante; //Para guardar el párrafo de la carta

                        //Acciones al pasar el ratón o seleccionarla de la lista
                        panelErrantes.appendChild(cartaErrante);

                        cartaErrante.addEventListener("mouseover", () => {
                            //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                            cartaErrante.style.backgroundColor = "purple";
                            cartaErrante.style.color = "white";
                        });
                        cartaErrante.addEventListener("mouseout", () => {
                            //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                            cartaErrante.style.backgroundColor = "transparent";
                            cartaErrante.style.color = "black";
                        });
                        cartaErrante.addEventListener("click", () => {
                            //Cambia el fondo de la letra para resaltar que se va a seleccionar dicha carta
                            cartaErrante.style.backgroundColor = "green";
                            cartaErrante.style.color = "white";
                            cartaSeleccionadaErrante = carta; // Almacena la carta seleccionada
                            console.log("Carta errante seleccionada: " + cartaSeleccionadaErrante.tipoEstrella);

                            //Comprobar si la carta errante seleccionada puede derrotar a la carta del sistema solar
                            if (comprobacionOrbita){
                                
                                if (cartaSeleccionadaErrante.ordenFuerza < cartaSeleccionada.ordenFuerza
                                    && !jugador.erranteDestruida) {

                                    alert("¡Has destruido la carta del sistema solar!");

                                    // Buscar la posición de la carta dentro del array del sistema solar
                                    let posCartaSistema = jugador2.sistemaSolar.findIndex(
                                        elemento => elemento[0] === cartaSeleccionada && elemento[1] === orbitaCartaSeleccionada
                                    );

                                    if (posCartaSistema !== -1) {

                                        // Obtener el número de órbita antes de eliminarla
                                        //let numeroOrbita = jugador2.sistemaSolar[posCartaSistema][1];

                                        //Para que desaparezca de la lista del otro jugador y de su interfaz
                                        destruirCartaSistema(jugador2, posCartaSistema);

                                        //Para que desaparezca también de la interfaz
                                        cartaSeleccionada.elementoHTML.remove();

                                        console.log("Carta del sistema solar destruida");

                                        //Para que desaparezca también la carta errante, que es de un solo uso
                                        let posCartaErrante = jugador.errantes.indexOf(cartaSeleccionadaErrante);
                                        destruirCartaErrante(jugador, posCartaErrante);

                                        //Para que desaparezca también de la interfaz
                                        cartaSeleccionadaErrante.elementoHTML.remove();

                                        //Para que solo se pueda atacar con una errante una vez por turno
                                        jugador.erranteDestruida = true;
                                        console.log("Carta errante destruida");

                                    } else {
                                        console.log("No se ha encontrado la carta en el sistema solar del adversario");
                                    }

                                } else if (cartaSeleccionadaErrante.ordenFuerza >= cartaSeleccionada.ordenFuerza) {
                                    alert("Tú carta no es lo bastante fuerte para destruirla :(");
                                } else if (jugador.erranteDestruida) {
                                    alert("Solo puedes atacar con una errante durante tu turno");
                                }
                            } else {
                                alert("No has seleccionado ninguna carta váida para destruir.")
                            }
                        });
                    });
                };
            };

        });

        panelSistemaSolar.appendChild(botonAtacar);
    }
};

//BOTÓN PARA MOSTRAR LAS SIGUIENTES CARTAS DEL MAZO 
const botonSiguientesCartas = document.getElementById("botonSiguientesCartas");
const cartas = document.querySelectorAll("#filaCartas .carta");
const totalCartas = cartas.length;
const cartasMostradas = 7; // Número de cartas que se muestran inicialmente
let inicio = 0; // Índice de la primera carta mostrada



function moverMazo(){
    const jugadorActual = jugadores.find(jugador => jugador.turno);
    const totalCartasJugador = jugadorActual.cartas.length;

    // Calcular el nuevo índice de inicio
    inicio = (inicio + cartasMostradas) % totalCartasJugador;

    // Mostrar las cartas correspondientes
    interfazCartas(jugadorActual, inicio);
}

botonSiguientesCartas.addEventListener("click", () => {
    console.log("Botón de siguientes cartas pulsado");
    moverMazo();
});





//Abrir el menú de selección de cartas cuando un jugador coloque una 
//carta de batalla central 

function abrirMenuCombate(jugadorSiguiente,cartaCentral){
    const panelCombate = document.getElementById("panelCombate");
    panelCombate.classList.toggle("oculto");
    
    //Crear el texto 
    panelCombate.innerHTML = `<h2>COMBATE DE CARTAS  </h2>
        <h3>El otro jugador debe abrir su mazo y seleccionar la carta
    a entregar:</h3>`;

    //Crear un botón para que el otro jugador acceda a su mazo 
    const botonCombate = document.createElement('button');
    botonCombate.innerHTML = "Ver mazo";
    botonCombate.id = "botonCombate";
    panelCombate.appendChild(botonCombate);

    //Abrir el mazo al pulsar el boton 
    botonCombate.addEventListener("click", () => {
        abrirMazo(jugadorSiguiente,cartaCentral); //DESARROLLAR FUNCIÓN
        console.log("Botón de combate pulsado");
    });

    //BOTÓN PARA CERRAR EL MENÚ!!
    const boton = document.createElement("button");
    boton.innerHTML = "Cerrar";
    boton.className = "botonCerrar";
    panelCombate.appendChild(boton); 

    boton.addEventListener("click",()=>{
        panelCombate.classList.toggle("oculto");
    });
}

function abrirMazo(jugadorSiguiente,cartaCentral){
    const panelCartas = document.getElementById("panelCartas");
    panelCartas.classList.toggle("oculto");

    //Para limpiarlo de los elementos que había antes
    panelCartas.innerHTML = "";

    const info = document.createElement("h2");
    info.innerHTML = "Selecciona una carta menor para entregar:";
    panelCartas.appendChild(info);

    jugadores.find(jugador => !jugador.turno).cartas.forEach(carta => {
            const cartaElemento = document.createElement("img");
            cartaElemento.src = carta.imagen;
            cartaElemento.id = "cartaAdversario";

            carta.elementoHTML = cartaElemento;

            panelCartas.appendChild(cartaElemento);

            //Comprobar que la carta realmente es menor a la otra y despues destruirla 
            //y transferirla al mazo del otro jugador
            cartaElemento.addEventListener("click", () => {
                cartaSeleccionada= carta; // Almacena la carta seleccionada
                console.log("Carta seleccionada para entregar: " + cartaSeleccionada.tipoEstrella); 

                //Comprobar si la carta errante seleccionada puede derrotar a la carta del sistema solar
                if (cartaSeleccionada.ordenFuerza > cartaCentral.ordenFuerza) {
                    alert("¡Has entregado esta carta!");
                    let tipoCarta = cartaSeleccionada.tipoEstrella; 
                    let posCarta = jugadorSiguiente.cartas.indexOf(tipoCarta);

                    //Para que desaparezca de la lista del otro jugador y de su interfaz 
                    entregarCarta(jugadorSiguiente,posCarta);

                    //Para que desaparezca también de la interfaz
                    cartaSeleccionada.elementoHTML.remove();

                    //Para que aparezca en el mazo del jugador que ha ganado la batalla
                    const jugadorActual = jugadores.find(jugador => jugador.turno);
                    obtenerCarta(jugadorActual,cartaSeleccionada);

                    //Hacer que la carta central de batalla sea devuelta al mazo del jugador
                    const cartaCombate = document.getElementById("cartaCombate");
                    cartaCombate.innerHTML = null;
                    jugadorActual.cartaCentral = null; //para que deje de tener la referencia
                    obtenerCarta(jugadorActual,cartaCentral);
                        
                    console.log("Carta entregada");

                } else {
                    alert("No puedes entregar una carta mayor a la atacante");
                }
            });
    });

    const boton = document.createElement("button");
    boton.innerHTML = "Cerrar mazo";
    boton.className = "botonCerrar";
    panelCartas.appendChild(boton); 

    boton.addEventListener("click",()=>{
        panelCartas.classList.toggle("oculto");
    });
}

//ABRIR EL MENÚ DE FUSIÓN DE ESTRELLAS Y SELECCIONAR LAS CARTAS A FUSIONAR

let cartasSeleccionadasFusion = [];
let jugadorActual = jugadores.find(jugador => jugador.turno);

const panelFusion = document.getElementById("panelFusion");
const fusion1 = document.getElementById("fusion1");
const fusion2 = document.getElementById("fusion2");

const btnFusionar = document.getElementById("btnFusionar");
const filaCartas = document.getElementById("filaCartas");
const botonFusion = document.getElementById("botonFusionarEstrellas");
const btnCancelarFusion = document.getElementById("btnCancelarFusion");


function abrirFusionEstrellas() {
    const panelFusion = document.getElementById("panelFusion");
    panelFusion.classList.toggle("oculto");

    //reiniciar todo 
    cartasSeleccionadasFusion = [];
    fusion1.innerHTML = "";
    fusion2.innerHTML = "";
}

botonFusion.addEventListener("click", ()=>{
    abrirFusionEstrellas();
});

btnCancelarFusion.addEventListener("click", ()=>{
    panelFusion.classList.toggle("oculto");

    //reiniciar para que los cambios no se guarden para la próxima vez
    cartasSeleccionadasFusion = [];

    fusion1.innerHTML = "";
    fusion2.innerHTML = "";

    // Quitar el resaltado de todas las cartas
    document.querySelectorAll(".carta")
        .forEach(carta => carta.classList.remove("seleccionadaFusion"));
});

//Este botón llamará a la función de fusionar estrellas
btnFusionar.addEventListener("click",()=>{
    panelFusion.classList.toggle("oculto");
    const carta1 = cartasSeleccionadasFusion[0];
    const carta2 = cartasSeleccionadasFusion[1];
    //alert("Cartas seleccionadas:",carta1.tipo,carta2.tipo);
    console.log("carta1:",carta1.carta.tipoEstrella);
    console.log("carta2:",carta2.carta.tipoEstrella);

    if (jugadorActual.cartaFusionada == false){
        var fusionada = fusionarEstrellas(jugadorActual,carta1,carta2);
    } else{
        alert("Solo puedes fusionar dos cartas cada turno!");
    }

    if (fusionada){
        jugadorActual.cartaFusionada = true;
    }
    
    //Reiniciar para que los cambios no se guarden para la próxima vez después de fusionar
    cartasSeleccionadasFusion = [];

    fusion1.innerHTML = "";
    fusion2.innerHTML = "";

    // Quitar el resaltado de todas las cartas
    document.querySelectorAll(".carta")
        .forEach(carta => carta.classList.remove("seleccionadaFusion"));
});

// SELECCIONAR CARTAS PARA LA FUSIÓN
filaCartas.addEventListener("click", (event) => {

    // Obtener la imagen pulsada
    const imagenHTML = event.target.closest(".imgCarta");

    if (!imagenHTML) return;

    // Comprobar que el panel está abierto
    if (panelFusion.classList.contains("oculto")) return;

    // Obtener el contenedor de la carta
    const cartaHTML = imagenHTML.closest(".carta");

    // Obtener el objeto original
    const carta = imagenHTML.cartaDatos;

    if (!carta) return;

    // Obtener la posición de la carta en la mano
    const posicion = imagenHTML.dataset.posicion;

    // Comprobar si ESA MISMA POSICIÓN ya estaba seleccionada
    const indiceSeleccionada = cartasSeleccionadasFusion.findIndex(
        seleccion => seleccion.posicion === posicion
    );

    if (indiceSeleccionada !== -1) {

        // Si ya estaba seleccionada, deseleccionarla
        cartasSeleccionadasFusion.splice(indiceSeleccionada, 1);

        cartaHTML.classList.remove("seleccionadaFusion");

    } else {

        // No permitir seleccionar más de dos cartas
        if (cartasSeleccionadasFusion.length >= 2) return;


        // Guardar el objeto y su posición
        cartasSeleccionadasFusion.push({
            carta: carta,
            posicion: posicion
        });

        console.log("Cartas seleccionadas:", cartasSeleccionadasFusion);

        cartaHTML.classList.add("seleccionadaFusion");
    }

    // Actualizar los huecos del panel
    actualizarCartasFusion();

    console.log("Número de cartas:", cartasSeleccionadasFusion.length);

});

// MOSTRAR LAS CARTAS SELECCIONADAS EN EL PANEL DE FUSIÓN
function actualizarCartasFusion() {

    fusion1.innerHTML = "";
    fusion2.innerHTML = "";

    const huecos = [fusion1, fusion2];

    cartasSeleccionadasFusion.forEach((seleccion, index) => {

        // Buscar la imagen original por su posición
        const imagenOriginal = Array.from(
            document.querySelectorAll(".imgCarta")
        ).find(imagen => imagen.dataset.posicion === seleccion.posicion);

        if (!imagenOriginal) return;

        // Copiar la imagen
        const imagen = imagenOriginal.cloneNode(true);

        imagen.draggable = false;

        // Colocar en el hueco correspondiente
        huecos[index].appendChild(imagen);

    });
}

//VENTANA CON LAS ACCIONES DISPONIBLES ESTE TURNO 
const botonVerAcciones = document.getElementById("botonVerAcciones");

botonVerAcciones.addEventListener("click", () => {
    ListaAcciones();
});

function ListaAcciones(){
    var jugadorActual = jugadores.find(jugador => jugador.turno);
    
    const panelAcciones = document.getElementById("panelAcciones");
    panelAcciones.classList.toggle("oculto");

    const listaAcciones = document.getElementById("acciones");

    listaAcciones.innerHTML = ""; 

    if (jugadorActual.cartaSistemaColocada == false){
        let elementoLista = document.createElement("p");
        elementoLista.innerHTML = "Colocar una carta en tu sistema solar.";
        listaAcciones.appendChild(elementoLista);
    }

    if (jugadorActual.erranteColocada == false){
        let elementoLista = document.createElement("p");
        elementoLista.innerHTML = "Colocar una carta errante.";
        listaAcciones.appendChild(elementoLista);
    }

    if (jugadorActual.erranteDestruida == false){
        let elementoLista = document.createElement("p");
        elementoLista.innerHTML = "Destruir una carta del sistema solar.";
        listaAcciones.appendChild(elementoLista);
    }

    if (jugadorActual.cartaCentralColocada == false){
        let elementoLista = document.createElement("p");
        elementoLista.innerHTML = "Colocar una carta de combate central.";
        listaAcciones.appendChild(elementoLista);
    }
}

const botonCerrarAcciones = document.getElementById("botonCerrarAcciones");

botonCerrarAcciones.addEventListener("click", () => {
    ListaAcciones();
});

export{abrirMenuCombate};






