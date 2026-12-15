import { escenas } from "./db/escenas.js";
import { pensamientos } from "./db/pensamientos.js";
import { iniciarAudio, prepararAudio, pausarAudio } from "./audio.js";

const pantalla = document.querySelector("#pantalla");
let investigacion = 0;
let empresaElegida = "Ninguna";
let pruebasGuardadas = false;
let estadoJuego = "Inicio";
let escenaActual = "inicio";
let decisionExperimento = "Pendiente";
let finalAlcanzado = 0;

const estados = {
  anomalias: "Sin_revisar",
  pruebas: "No_Descubiertas",
  informe: "No_Leido",
  responsable: "No_Investigado",
  pista: "No_Seguida",
  sala: "No_Explorada",
  dispositivo: "No_Inspeccionado",
  transferencia: "No_Rastreada"
};

function reiniciarVariables() {
  investigacion = 0;
  empresaElegida = "Ninguna";
  pruebasGuardadas = false;
  estadoJuego = "En_Curso";
  decisionExperimento = "Pendiente";
  finalAlcanzado = 0;
  estados.anomalias = "Sin_revisar";
  estados.pruebas = "No_Descubiertas";
  estados.informe = "No_Leido";
  estados.responsable = "No_Investigado";
  estados.pista = "No_Seguida";
  estados.sala = "No_Explorada";
  estados.dispositivo = "No_Inspeccionado";
  estados.transferencia = "No_Rastreada";
}

// The rendering approach using loops and innerHTML from the previous version is retained.
function mostrarEscena(id) {
  for (const escena of escenas) {
    if (escena.id === id) {
      escenaActual = id;
      pantalla.innerHTML = `
        <section class="vista vista-${escena.tipo} tema-${escena.tema}">
          <div class="encabezado-escena">
            <p>${escena.ubicacion}</p>
            <p>AURORA / THE TRUTH</p>
          </div>
          <div class="contenido-escena">
            <div class="imagenes" role="group" aria-label="Visuals for ${escena.titulo}">
              <div class="escenario" aria-label="Scene"></div>
              <div class="personaje" aria-label="Character" hidden></div>
            </div>
            <div class="decision">
              ${escena.momento ? `<p class="momento-historia">${escena.momento}</p>` : ""}
              <p class="etiqueta">${escena.etiqueta}</p>
              <h2 id="titulo-escena" tabindex="-1">${escena.titulo}</h2>
              <div id="consecuencia" role="status"></div>
              <div id="texto"></div>
              <div class="controles-narracion">
                <button type="button" class="boton-menu" id="boton-narracion" aria-pressed="false">Play narrator</button>
                <p id="estado-audio" role="status"></p>
              </div>
              <section id="voz-interior" class="voz-interior" aria-labelledby="titulo-pensamiento" hidden>
                <p class="etiqueta">ANNIE'S VOICE</p>
                <h3 id="titulo-pensamiento">What I don't say out loud</h3>
                <p id="emocion-annie" class="emocion-annie"></p>
                <p id="pensamiento-annie"></p>
                <button type="button" class="boton-menu" id="boton-pensamiento" aria-pressed="false">Listen to Annie</button>
                <p id="estado-pensamiento" class="estado-voz" role="status"></p>
              </section>
              <div id="opciones" class="opciones"></div>
            </div>
          </div>
        </section>
      `;

      const texto = document.querySelector("#texto");
      for (const parrafo of escena.textos) {
        texto.innerHTML += `<p>${parrafo}</p>`;
      }
      if (escena.instrucciones) {
        let pasos = "";
        for (const instruccion of escena.instrucciones) {
          pasos += `<li>${instruccion}</li>`;
        }
        texto.innerHTML += `<aside class="instrucciones" aria-labelledby="titulo-instrucciones"><h3 id="titulo-instrucciones">How to play</h3><ul>${pasos}</ul></aside>`;
      }

      const opciones = document.querySelector("#opciones");
      if (escena.pregunta !== "") {
        opciones.innerHTML = `<h3>${escena.pregunta}</h3>`;
      }

      let claseBoton = "primario";
      if (escena.tipo === "decision") {
        claseBoton = "opcion";
      }
      for (const opcion of escena.opciones) {
        opciones.innerHTML += `<button type="button" class="${claseBoton}" id="${opcion.id}">${opcion.texto}</button>`;
      }

      const pensamiento = elegirPensamiento(escena.id);
      const panel = document.querySelector("#voz-interior");
      if (pensamiento) {
        panel.hidden = false;
        document.querySelector("#emocion-annie").textContent = pensamiento.emocion;
        document.querySelector("#pensamiento-annie").textContent = pensamiento.texto;
      }
      cargarRecursos(escena);
      prepararAudio(escena, pensamiento);
      document.querySelector("#titulo-escena").focus({ preventScroll: true });
      window.scrollTo(0, 0);
      return;
    }
  }
  pantalla.innerHTML = "<p>Could not open the scene. Use Home to start over.</p>";
}

// The interior voice only uses information that Annie has already obtained in this journey.
function elegirPensamiento(id) {
  let cuando = "siempre";
  if (id === "informe") {
    if (pruebasGuardadas) cuando = "conCopias";
    else if (estados.pruebas === "Borradas") cuando = "pruebasBorradas";
  }
  if (id === "llegadaNorthBio" || id === "flujoAurora") {
    if (estados.pista === "Archivos_Guardados") cuando = "conConexion";
    else if (id === "llegadaNorthBio" && empresaElegida === "NovaSphere") cuando = "desdeNovaSphere";
  }
  if (id === "propuesta") {
    if (estados.sala === "Ignorada") cuando = "salaIgnorada";
    else if (estados.dispositivo === "Ignorado") cuando = "dispositivoIgnorado";
    else if (estados.transferencia === "Sistema_Cerrado") cuando = "transferenciaCerrada";
  }
  if (["experimento", "aceptarExperimento", "rechazarExperimento"].includes(id)) {
    if (investigacion === 100) cuando = "completa";
    else if (investigacion >= 50) cuando = "parcial";
  }
  return pensamientos.find(function (pensamiento) {
    return pensamiento.escena === id && pensamiento.cuando === cuando;
  }) || null;
}

function mostrarPasoTiempo(id, continuar) {
  mostrarIntermedias([id], continuar);
}

// GIFs and images use `<img>`; MP4/WebM/Ogg retain the video player.
function cargarRecursos(escena) {
  const imagenes = document.querySelector(".imagenes");
  const escenario = document.querySelector(".escenario");
  const personaje = document.querySelector(".personaje");

  if (escena.cinematica) {
    escenario.innerHTML = `<video src="${escena.cinematica}" controls playsinline preload="metadata" aria-label="Opening cutscene"></video>`;
    const video = escenario.querySelector("video");
    video.addEventListener("play", pausarAudio);
  } else if (escena.imagen) {
    escenario.innerHTML = `<img src="${escena.imagen}" alt="${escena.titulo}">`;
  } else if (escena.id === "introduccion") {
    escenario.innerHTML = `<div class="cinematica-pendiente"><p>Opening cutscene</p><small>Coming soon · You can continue with the story.</small></div>`;
  } else {
    imagenes.hidden = true;
    document.querySelector(".contenido-escena").classList.add("sin-recursos");
  }

  if (escena.animacion || escena.personaje) {
    const ruta = escena.animacion || escena.personaje;
    personaje.hidden = false;
    personaje.classList.add(escena.posicion || "annie");
    if (escena.primerPlano) personaje.classList.add("primer-plano");
    if (/\.(mp4|webm|ogv|ogg)$/i.test(ruta)) {
      personaje.innerHTML = `<video src="${ruta}" autoplay muted playsinline aria-label="Animation of ${escena.titulo}"></video>`;
    } else {
      personaje.innerHTML = `<img src="${ruta}" alt="${escena.posicion === "empleado" ? "NorthBio Representative" : "Annie"}">`;
    }
    // The character is integrated into the scene, without a frame or placeholder.
  }

  const recursos = document.querySelectorAll(".imagenes img, .imagenes video");
  for (const recurso of recursos) {
    recurso.addEventListener("error", function () {
      recurso.remove();
      mostrarConsecuencia("Could not load a visual asset. You can continue with the scene text.");
    });
  }
}

// The intermediate stages have a continuation and do not grant rewards again.
function mostrarIntermedias(ids, continuar) {
  let indice = 0;
  function avanzar() {
    if (indice === ids.length) {
      continuar();
      return;
    }
    const id = ids[indice];
    indice = indice + 1;
    mostrarEscena(id);
    document.querySelector("#continuar").addEventListener("click", function () {
      if (escenaActual !== id) return;
      avanzar();
    });
  }
  avanzar();
}

function mostrarConsecuencia(mensaje) {
  const consecuencia = document.querySelector("#consecuencia");
  consecuencia.innerHTML = `<p>${mensaje}</p>`;
}

function iniciarInicio() {
  estadoJuego = "Inicio";
  const comenzar = document.querySelector("#comenzar");
  comenzar.addEventListener("click", function () {
    if (escenaActual !== "inicio") return;
    reiniciarVariables();
    mostrarEscena("introduccion");
    iniciarIntroduccion();
  });

  const creditos = document.querySelector("#creditos");
  creditos.addEventListener("click", function () {
    if (escenaActual !== "inicio") return;
    mostrarEscena("creditos");
    const volver = document.querySelector("#volver");
    volver.addEventListener("click", function () {
      if (escenaActual !== "creditos") return;
      mostrarEscena("inicio");
      iniciarInicio();
    });
  });
}

function terminarPartida(numero) {
  estadoJuego = "Finalizado";
  finalAlcanzado = numero;
  if ([1, 2, 6, 7, 8].includes(numero)) {
    mostrarPasoTiempo("tiempoEpilogo", function () {
      mostrarEscena("final" + numero);
      iniciarFinal();
    });
  } else {
    mostrarEscena("final" + numero);
    iniciarFinal();
  }
}

// Only the finals of NorthBio depend on the research range.
function determinarFinal() {
  if (decisionExperimento === "Aceptado") {
    if (investigacion < 50) {
      terminarPartida(3);
    } else if (investigacion < 100) {
      terminarPartida(4);
    } else {
      terminarPartida(5);
    }
  } else if (decisionExperimento === "Rechazado") {
    if (investigacion < 50) {
      mostrarIntermedias(["despido"], function () {
        terminarPartida(6);
      });
    } else if (investigacion < 100) {
      mostrarIntermedias(["despido"], function () {
        terminarPartida(7);
      });
    } else {
      terminarPartida(8);
    }
  }
}

function iniciarIntroduccion() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "introduccion") return;
    mostrarEscena("postulacion");
    iniciarPostulacion();
  });
}

function iniciarPostulacion() {
  const novasphere = document.querySelector("#novasphere");
  novasphere.addEventListener("click", function () {
    if (escenaActual !== "postulacion") return;
    comenzarNovaSphere();
  });

  const northbio = document.querySelector("#northbio");
  northbio.addEventListener("click", function () {
    if (escenaActual !== "postulacion") return;
    empresaElegida = "NorthBio";
    mostrarPasoTiempo("tiempoNorthBio", function () {
      mostrarEscena("llegadaNorthBio");
      iniciarLlegadaNorthBio();
    });
  });
}

function comenzarNovaSphere() {
  empresaElegida = "NovaSphere";
  mostrarPasoTiempo("tiempoNovaSphere", function () {
    mostrarEscena("primerDia");
    iniciarPrimerDia();
  });
}

function iniciarPrimerDia() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "primerDia") return;
    mostrarEscena("anomalias");
    iniciarAnomalias();
  });
}

function iniciarAnomalias() {
  const investigar = document.querySelector("#investigar");
  investigar.addEventListener("click", function () {
    if (escenaActual !== "anomalias") return;
    investigacion = investigacion + 10;
    estados.anomalias = "Investigadas";
    mostrarIntermedias(["investigarAnomalias"], function () {
      mostrarEscena("registroAlterado");
      iniciarRegistroAlterado();
    });
  });

  const ignorar = document.querySelector("#ignorar");
  ignorar.addEventListener("click", function () {
    if (escenaActual !== "anomalias") return;
    estados.anomalias = "Ignoradas";
    mostrarIntermedias(["ignorarAsunto"], function () {
      mostrarEscena("limpieza");
      iniciarLimpieza();
    });
  });
}

function iniciarRegistroAlterado() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "registroAlterado") return;
    mostrarEscena("registros");
    iniciarRegistros();
  });
}

function iniciarRegistros() {
  const guardar = document.querySelector("#guardar");
  guardar.addEventListener("click", function () {
    if (escenaActual !== "registros") return;
    investigacion = investigacion + 10;
    pruebasGuardadas = true;
    estados.pruebas = "Guardadas";
    mostrarIntermedias(["guardarCopias", "copiasConservadas"], function () {
      mostrarPasoTiempo("tiempoRevision", function () {
        mostrarEscena("informeEncontrado");
        iniciarInformeEncontrado();
      });
    });
  });

  const borrar = document.querySelector("#borrar");
  borrar.addEventListener("click", function () {
    if (escenaActual !== "registros") return;
    pruebasGuardadas = false;
    estados.pruebas = "Borradas";
    mostrarIntermedias(["borrarPruebas", "eliminacion"], function () {
      mostrarPasoTiempo("tiempoRevision", function () {
        mostrarEscena("informeEncontrado");
        iniciarInformeEncontrado();
      });
    });
  });
}

function iniciarLimpieza() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "limpieza") return;
    mostrarPasoTiempo("tiempoRevision", function () {
      mostrarPasoTiempo("tiempoRevision", function () {
        mostrarEscena("informeEncontrado");
        iniciarInformeEncontrado();
      });
    });
  });
}

function iniciarInformeEncontrado() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "informeEncontrado") return;
    mostrarEscena("informe");
    iniciarInforme();
  });
}

function iniciarInforme() {
  if (pruebasGuardadas === true) {
    mostrarConsecuencia("You kept the copies of the records you saved.");
  } else if (estados.pruebas === "Borradas") {
    mostrarConsecuencia("You deleted the previous evidence. You no longer have those copies to compare with the report.");
  } else {
    mostrarConsecuencia("You reached the report without investigating the anomalies or keeping the altered records.");
  }

  const revisar = document.querySelector("#revisar");
  revisar.addEventListener("click", function () {
    if (escenaActual !== "informe") return;
    investigacion = investigacion + 10;
    estados.informe = "Revisado";
    mostrarIntermedias(["revisarArchivos"], function () {
      mostrarEscena("datosEncubiertos");
      iniciarDatosEncubiertos();
    });
  });

  const cerrar = document.querySelector("#cerrar");
  cerrar.addEventListener("click", function () {
    if (escenaActual !== "informe") return;
    estados.informe = "Cerrado";
    mostrarIntermedias(["cerrarArchivo"], function () {
      mostrarEscena("nuevaPostulacion");
      iniciarNuevaPostulacion();
    });
  });
}

function iniciarDatosEncubiertos() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "datosEncubiertos") return;
    mostrarEscena("responsable");
    iniciarResponsable();
  });
}

function iniciarResponsable() {
  const investigarResponsable = document.querySelector("#investigar-responsable");
  investigarResponsable.addEventListener("click", function () {
    if (escenaActual !== "responsable") return;
    investigacion = investigacion + 10;
    estados.responsable = "Investigado";
    mostrarIntermedias(["investigarResponsable"], function () {
      mostrarEscena("inscripcionEncontrada");
      iniciarInscripcionEncontrada();
    });
  });

  const aceptarExplicacion = document.querySelector("#aceptar-explicacion");
  aceptarExplicacion.addEventListener("click", function () {
    if (escenaActual !== "responsable") return;
    estados.responsable = "Explicacion_Aceptada";
    mostrarIntermedias(["aceptarExplicacion"], function () {
      terminarPartida(1);
    });
  });
}

function iniciarInscripcionEncontrada() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "inscripcionEncontrada") return;
    mostrarEscena("pistaAurora");
    iniciarPistaAurora();
  });
}

function iniciarPistaAurora() {
  const seguirPista = document.querySelector("#seguir-pista");
  seguirPista.addEventListener("click", function () {
    if (escenaActual !== "pistaAurora") return;
    investigacion = investigacion + 30;
    estados.pista = "Archivos_Guardados";
    mostrarPasoTiempo("tiempoConexion", function () {
      mostrarEscena("transicionNorthBio");
      iniciarTransicionNorthBio();
    });
  });

  const terminar = document.querySelector("#terminar");
  terminar.addEventListener("click", function () {
    if (escenaActual !== "pistaAurora") return;
    estados.pista = "Investigacion_Terminada";
    mostrarIntermedias(["terminarInvestigacion"], function () {
      terminarPartida(2);
    });
  });
}

function iniciarNuevaPostulacion() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "nuevaPostulacion") return;
    mostrarPasoTiempo("tiempoNuevaPostulacion", function () {
      mostrarEscena("llegadaNorthBio");
      iniciarLlegadaNorthBio();
    });
  });
}

function iniciarTransicionNorthBio() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "transicionNorthBio") return;
    mostrarEscena("llegadaNorthBio");
    iniciarLlegadaNorthBio();
  });
}

function iniciarLlegadaNorthBio() {
  if (estados.pista === "Archivos_Guardados") {
    mostrarConsecuencia("The files you saved brought you to NorthBio. You keep investigating the connection between both companies.");
  } else if (empresaElegida === "NovaSphere") {
    mostrarConsecuencia("You reach NorthBio after closing the NovaSphere report. Your job search continues, but that lead remains unexplored.");
  } else {
    mostrarConsecuencia("Your application brought you directly to NorthBio. You don't know what is happening at NovaSphere.");
  }

  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "llegadaNorthBio") return;
    mostrarIntermedias(["pasilloRestringido"], function () {
      mostrarEscena("salaRestringida");
      iniciarSalaRestringida();
    });
  });
}

function iniciarSalaRestringida() {
  const investigarSala = document.querySelector("#investigar-sala");
  investigarSala.addEventListener("click", function () {
    if (escenaActual !== "salaRestringida") return;
    investigacion = investigacion + 10;
    estados.sala = "Investigada";
    mostrarEscena("tecnologiaEncontrada");
    iniciarTecnologiaEncontrada();
  });

  const alejarse = document.querySelector("#alejarse");
  alejarse.addEventListener("click", function () {
    if (escenaActual !== "salaRestringida") return;
    estados.sala = "Ignorada";
    mostrarIntermedias(["alejarseSala"], function () {
      mostrarPasoTiempo("tiempoConvocatoria", function () {
        mostrarEscena("propuesta");
        iniciarPropuesta();
      });
    });
  });
}

function iniciarTecnologiaEncontrada() {
  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "tecnologiaEncontrada") return;
    mostrarIntermedias(["equipoNeuronal"], function () {
      mostrarEscena("dispositivoNeuronal");
      iniciarDispositivoNeuronal();
    });
  });
}

function iniciarDispositivoNeuronal() {
  const inspeccionar = document.querySelector("#inspeccionar");
  inspeccionar.addEventListener("click", function () {
    if (escenaActual !== "dispositivoNeuronal") return;
    investigacion = investigacion + 10;
    estados.dispositivo = "Inspeccionado";
    mostrarEscena("flujoAurora");
    iniciarFlujoAurora();
  });

  const salir = document.querySelector("#salir");
  salir.addEventListener("click", function () {
    if (escenaActual !== "dispositivoNeuronal") return;
    estados.dispositivo = "Ignorado";
    mostrarIntermedias(["salirDispositivo"], function () {
      mostrarPasoTiempo("tiempoConvocatoria", function () {
        mostrarEscena("propuesta");
        iniciarPropuesta();
      });
    });
  });
}

function iniciarFlujoAurora() {
  if (estados.pista === "Archivos_Guardados") {
    mostrarConsecuencia("You recognize the name AURORA from the NovaSphere files. The connection no longer seems like a coincidence.");
  } else {
    mostrarConsecuencia("«What is AURORA?», you wonder. It's the first time you come across that name.");
  }

  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "flujoAurora") return;
    mostrarIntermedias(["transferenciaEncontrada"], function () {
      mostrarEscena("transferencia");
      iniciarTransferencia();
    });
  });
}

function iniciarTransferencia() {
  const seguirDatos = document.querySelector("#seguir-datos");
  seguirDatos.addEventListener("click", function () {
    if (escenaActual !== "transferencia") return;
    investigacion = investigacion + 10;
    estados.transferencia = "Camino_Seguido";
    mostrarIntermedias(["seguirDatos"], function () {
      mostrarPasoTiempo("tiempoConvocatoria", function () {
        mostrarEscena("propuesta");
        iniciarPropuesta();
      });
    });
  });

  const cerrarSistema = document.querySelector("#cerrar-sistema");
  cerrarSistema.addEventListener("click", function () {
    if (escenaActual !== "transferencia") return;
    estados.transferencia = "Sistema_Cerrado";
    mostrarIntermedias(["cerrarSistema"], function () {
      mostrarPasoTiempo("tiempoConvocatoria", function () {
        mostrarEscena("propuesta");
        iniciarPropuesta();
      });
    });
  });
}

function iniciarPropuesta() {
  if (estados.sala === "Ignorada") {
    mostrarConsecuencia("You walked away from the room. NorthBio still summons you to the trial, without showing you what was inside.");
  } else if (estados.dispositivo === "Ignorado") {
    mostrarConsecuencia("You left without inspecting the device. The company makes you an offer without revealing that information.");
  } else if (estados.transferencia === "Sistema_Cerrado") {
    mostrarConsecuencia("You closed the console without following the transmission. Nevertheless, NorthBio invites you to participate.");
  } else {
    mostrarConsecuencia("You followed the path of the data to AURORA. NorthBio summons you after that discovery.");
  }

  const continuar = document.querySelector("#continuar");
  continuar.addEventListener("click", function () {
    if (escenaActual !== "propuesta") return;
    mostrarIntermedias(["detallePropuesta"], function () {
      mostrarPasoTiempo("tiempoExperimento", function () {
        mostrarEscena("experimento");
        iniciarExperimento();
      });
    });
  });
}

function iniciarExperimento() {
  if (investigacion === 100) {
    mostrarConsecuencia("You reconstructed the full link between NovaSphere, NorthBio, and AURORA. You know the transfer means handing over your consciousness to an artificial body.");
  } else if (investigacion >= 50) {
    mostrarConsecuencia("You know that the accidents and altered files are related to AURORA. You still lack part of the truth about the transfer.");
  } else {
    mostrarConsecuencia("You haven't gathered enough evidence to understand what's behind the offer. You have to decide based on what you know.");
  }

  const aceptarExperimento = document.querySelector("#aceptar-experimento");
  aceptarExperimento.addEventListener("click", function () {
    if (escenaActual !== "experimento") return;
    decisionExperimento = "Aceptado";
    mostrarIntermedias(["aceptarExperimento"], determinarFinal);
  });

  const rechazarExperimento = document.querySelector("#rechazar-experimento");
  rechazarExperimento.addEventListener("click", function () {
    if (escenaActual !== "experimento") return;
    decisionExperimento = "Rechazado";
    mostrarIntermedias(["rechazarExperimento"], determinarFinal);
  });
}

function iniciarFinal() {
  const idFinal = escenaActual;
  if (finalAlcanzado >= 3) {
    const opciones = document.querySelector("#opciones");
    const invitacion = "To uncover AURORA's full secret, you could start a new game at NovaSphere and investigate whether there is a connection to NorthBio. Perhaps the clues from one company will help you understand what is happening in the other.";
    opciones.innerHTML = `
      <aside class="sugerencia-final" aria-labelledby="titulo-rejugar">
        <h3 id="titulo-rejugar">The truth has another perspective</h3>
        <p>${invitacion}</p>
        <button type="button" class="primario" id="jugar-novasphere">Play again from NovaSphere</button>
      </aside>
    ` + opciones.innerHTML;
    document.querySelector("#jugar-novasphere").addEventListener("click", function () {
      if (escenaActual !== idFinal) return;
      reiniciarVariables();
      comenzarNovaSphere();
    });
  }
  const volver = document.querySelector("#volver");
  volver.addEventListener("click", function () {
    if (escenaActual !== idFinal) return;
    mostrarEscena("inicio");
    iniciarInicio();
  });

  const reiniciar = document.querySelector("#reiniciar");
  reiniciar.addEventListener("click", function () {
    if (escenaActual !== idFinal) return;
    reiniciarVariables();
    mostrarEscena("introduccion");
    iniciarIntroduccion();
  });
}

const botonInicio = document.querySelector("#boton-inicio");
botonInicio.addEventListener("click", function () {
  mostrarEscena("inicio");
  iniciarInicio();
});

iniciarAudio();
mostrarEscena("inicio");
iniciarInicio();
