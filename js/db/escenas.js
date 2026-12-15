// Each object contains the content of a screen. The events are in app.js.
// The paths are relative to work on Live Server and GitHub Pages.
export const escenas = [
  {
    id: "inicio",
    titulo: "AURORA",
    ubicacion: "Canada · Near future",
    etiqueta: "THE TRUTH",
    tema: "cyan",
    tipo: "inicio",
    imagen: "",
    personaje: "",
    animacion: "",
    sonidos: [],
    narracion: "./assets/sonido/Narracion_Brian_C/inicio.mp3",
    textos: [
      "How far would you go to discover the truth?",
      "A narrative adventure of science fiction, mystery and choices.",
    ],
    instrucciones: [
      "During the story, interact from the right panel. On mobile, it appears below the scene.",
      "There you can read the narration and Annie's thoughts, or listen to them with their play and pause buttons.",
      "Click Continue to proceed and on the decision buttons to choose what Annie does. Your choices change the outcome.",
    ],
    pregunta: "",
    opciones: [
      { id: "comenzar", texto: "Start" },
      { id: "creditos", texto: "Credits" },
    ]
  },
  {
    id: "introduccion",
    momento: "A few months after your dad's death",
    titulo: "Annie's story",
    ubicacion: "Canada / Annie's Home",
    etiqueta: "INTRODUCTION",
    tema: "cyan",
    tipo: "narrativa",
    cinematica: "./assets/animaciones/AURORA_Introduccion.mp4",
    imagen: "",
    personaje: "",
    animacion: "",
    sonidos: [],
    narracion: "./assets/sonido/Narracion_Brian_C/introduccion.mp3",
    textos: [
      "You live in Canada and are passionate about biotechnology. You had to leave your studies after your father's death to take care of your sick mother.",
      "You need to find work to help her. You found two companies that might give you a chance: NovaSphere and NorthBio.",
      "On your phone, a message from your mother appears: «How was the job search? Don't worry about me». You look at your father's photo and reply: «I'll find something, mom».",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "postulacion",
    titulo: "Choose Company",
    ubicacion: "Canada / Job Search",
    etiqueta: "YOUR DECISION",
    tema: "violeta",
    tipo: "decision",
    imagen: "./assets/img/NorthBio/01_elegir_postulacion.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/J_ambiente_ciudad.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/postulacion.mp3",
    textos: [
      "NovaSphere works in biotechnology. NorthBio is dedicated to neuroscience and artificial intelligence.",
    ],
    pregunta: "Where do you want to apply?",
    opciones: [
      { id: "novasphere", texto: "NovaSphere" },
      { id: "northbio", texto: "NorthBio" },
    ]
  },
  {
    id: "primerDia",
    titulo: "First day at NovaSphere",
    ubicacion: "NovaSphere / Laboratory",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "narrativa",
    imagen: "./assets/img/NorthBio/02_novasphere.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/primerDia.mp3",
    textos: [
      "Your supervisor greets you in the laboratory. «The records are confidential. Stick to the assigned tasks».",
      "In front of your desk, a procedure is marked as verified on the computer. The physical document is still marked as pending.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "anomalias",
    titulo: "NovaSphere: anomalies",
    ubicacion: "NovaSphere / Procedures",
    etiqueta: "YOUR DECISION",
    tema: "cyan",
    tipo: "decision",
    imagen: "./assets/img/NovaSphere/NS01_detectas_anomalias.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/anomalias.mp3",
    textos: [
      "On your first day, your supervisor asks you to clean up the laboratory records and reminds you that they are confidential.",
      "You notice that some procedures are marked as verified on the computer, but the physical documents still show as pending.",
    ],
    pregunta: "What do you do?",
    opciones: [
      { id: "investigar", texto: "Investigate the anomalies" },
      { id: "ignorar", texto: "Ignore the issue" },
    ]
  },
  {
    id: "registroAlterado",
    titulo: "A date does not erase what happened",
    ubicacion: "NovaSphere / Digital Archive",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "narrativa",
    imagen: "./assets/img/NovaSphere/NS04_encontras_registros_alterados.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/registroAlterado.mp3",
    textos: [
      "You open the records related to the anomaly. The dates were changed and the author's signature disappeared.",
      "A camera turns towards your desk. «You can't fix an accident by changing the date», you think.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "registros",
    titulo: "Altered Records",
    ubicacion: "NovaSphere / Altered Records",
    etiqueta: "YOUR DECISION",
    tema: "cyan",
    tipo: "decision",
    imagen: "./assets/img/NovaSphere/NS04_encontras_registros_alterados.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/registros.mp3",
    textos: [
      "Upon investigating, you found files with modified dates and no name of who made the changes.",
    ],
    pregunta: "What do you do with the evidence?",
    opciones: [
      { id: "guardar", texto: "Save copies of the evidence" },
      { id: "borrar", texto: "Delete the evidence" },
    ]
  },
  {
    id: "limpieza",
    titulo: "The task continues",
    ubicacion: "NovaSphere / Registry cleaning",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "narrativa",
    imagen: "./assets/img/intermedias (con audio)/P04b_Limpieza/P04b_Limpieza.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/limpieza.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P04b_Limpieza/P04b_Limpieza_audio.mp3",
    textos: [
      "You decided not to investigate the anomalies and resume the routine cleaning of records.",
      "Among the documents you have to sort, an accident report appears. You haven't reviewed the previous discrepancies, but this file is still within your reach.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "informeEncontrado",
    titulo: "A crossed-out name",
    ubicacion: "NovaSphere / Incident File",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "narrativa",
    imagen: "./assets/img/NovaSphere/NS07_informe_accidente.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/informeEncontrado.mp3",
    textos: [
      "During the cleanup, you find an accident report with a covered name. Below there is a section of hidden annexes.",
      "You remember your mother's concern about you keeping your job. The screen awaits your next move.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "informe",
    titulo: "Accident Report",
    ubicacion: "NovaSphere / Accident Report",
    etiqueta: "YOUR DECISION",
    tema: "cyan",
    tipo: "decision",
    imagen: "./assets/img/NovaSphere/NS07_informe_accidente.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/informe.mp3",
    textos: [
      "While continuing to clean the records, you find an accident report that occurred in the facilities.",
      "There is A crossed-out name and several hidden files related to the case.",
    ],
    pregunta: "What do you decide?",
    opciones: [
      { id: "revisar", texto: "Review the hidden files" },
      { id: "cerrar", texto: "Close the file" },
    ]
  },
  {
    id: "datosEncubiertos",
    titulo: "Hidden Data",
    ubicacion: "NovaSphere / Hidden Data",
    etiqueta: "DISCOVERY",
    tema: "cyan",
    tipo: "narrativa",
    imagen: "./assets/img/intermedias (con audio)/P05_Encubrimiento/P05_Encubrimiento.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/F2_zumbido_grave.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/datosEncubiertos.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P05_Encubrimiento/P05_Encubrimiento_audio.mp3",
    textos: [
      "You compared the public report with the internal records. The hours of the accident don't match, and you found an order to modify the data.",
      "You discovered that someone tried to cover up what happened.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "responsable",
    titulo: "The Responsible Party",
    ubicacion: "NovaSphere / Investigation of the Responsible Party",
    etiqueta: "YOUR DECISION",
    tema: "cyan",
    tipo: "decision",
    imagen: "./assets/img/NovaSphere/NS10_descubris_encubrimiento.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/F2_zumbido_grave.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/responsable.mp3",
    textos: [
      "The official explanation does not clarify why the records were modified. You can continue investigating to discover who gave the order.",
    ],
    pregunta: "How do you proceed?",
    opciones: [
      { id: "investigar-responsable", texto: "Investigate the responsible party" },
      { id: "aceptar-explicacion", texto: "Accept the official explanation" },
    ]
  },
  {
    id: "inscripcionEncontrada",
    titulo: "Registered access",
    ubicacion: "NovaSphere / Internal permissions",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "narrativa",
    imagen: "./assets/img/intermedias (con audio)/P06_Nombre_AURORA/P06_Nombre_AURORA.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/inscripcionEncontrada.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P06_Nombre_AURORA/P06_Nombre_AURORA_audio.mp3",
    textos: [
      "You follow the chain of permissions and find a name among the references of the accident: AURORA.",
      "A notice appears on the terminal: «Registered access». You look towards the door. «If I continue, they will know».",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "pistaAurora",
    titulo: "The AURORA entry",
    ubicacion: "NovaSphere / AURORA inscription",
    etiqueta: "YOUR DECISION",
    tema: "violeta",
    tipo: "decision",
    imagen: "./assets/img/NovaSphere/NS13_encontras_inscripcion_AURORA.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/pistaAurora.mp3",
    textos: [
      "While investigating the person responsible, you found a chain of permissions with a name: AURORA. The files also mention NorthBio.",
      "The computer displays a registered access notice. Continuing the trail could be dangerous.",
    ],
    pregunta: "Do you want to continue the investigation?",
    opciones: [
      { id: "seguir-pista", texto: "Save the files and continue the investigation" },
      { id: "terminar", texto: "End the investigation" },
    ]
  },
  {
    id: "nuevaPostulacion",
    titulo: "Seeking an opportunity once again",
    ubicacion: "Canada / New application",
    etiqueta: "THE STORY",
    tema: "azul",
    tipo: "narrativa",
    imagen: "./assets/img/intermedias (con audio)/P07_Renuncia/P07_Renuncia.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/nuevaPostulacion.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P07_Renuncia/P07_Renuncia_audio.mp3",
    textos: [
      "You closed the report without reviewing the annexes. You decide to leave NovaSphere and return to job offers.",
      "The NorthBio application is still available. You continue your search there, unaware of what the NovaSphere report was hiding.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "transicionNorthBio",
    titulo: "The other end of the connection",
    ubicacion: "Canada / Path to NorthBio",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "narrativa",
    imagen: "./assets/img/NovaSphere/NS14_guardas_archivos_y_seguís_pista.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
      "./assets/sonido/Efectos/C_pasos_pasillo.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/transicionNorthBio.mp3",
    textos: [
      "You saved the files that mention AURORA. A data exchange reference connects NovaSphere with NorthBio.",
      "You travel to the neuroscience complex. On the phone you receive another message: «Everything's fine at home. Don't take too long». You put away the phone and continue forward.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "llegadaNorthBio",
    titulo: "Outside the route",
    ubicacion: "NorthBio / Research wing",
    etiqueta: "THE STORY",
    tema: "azul",
    tipo: "narrativa",
    imagen: "./assets/img/NorthBio/03_northbio.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/llegadaNorthBio.mp3",
    textos: [
      "An employee greets you at NorthBio: «The research wing is not part of your route».",
      "As you turn down an empty hallway, you notice a glow behind an open door. The plaque reads «Restricted Access».",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "salaRestringida",
    titulo: "An open door",
    ubicacion: "NorthBio / Restricted room",
    etiqueta: "YOUR DECISION",
    tema: "azul",
    tipo: "decision",
    imagen: "./assets/img/NorthBio/04_sala_restringida.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/F2_zumbido_grave.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/salaRestringida.mp3",
    textos: [
      "There is something lit inside the room. The light reaches the door frame and the hallway remains silent.",
      "You can approach to find out what it is or continue down the corridor without entering.",
    ],
    pregunta: "What do you do in front of the restricted room?",
    opciones: [
      { id: "investigar-sala", texto: "Investigate the room" },
      { id: "alejarse", texto: "Move away" },
    ]
  },
  {
    id: "tecnologiaEncontrada",
    titulo: "Something you recognize",
    ubicacion: "NorthBio / Neural technology",
    etiqueta: "THE STORY",
    tema: "azul",
    tipo: "narrativa",
    imagen: "./assets/img/NorthBio/05_investigar_mas.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/B_puerta_futurista.mp3",
      "./assets/sonido/Efectos/C_pasos_pasillo.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/tecnologiaEncontrada.mp3",
    textos: [
      "You entered the room. Brain activity diagrams illuminate a device. You recognize concepts from your studies, taken much further than you had ever seen.",
      "«Are they copying something?». You approach the console between awe and fear.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "dispositivoNeuronal",
    titulo: "The mind as a signal",
    ubicacion: "NorthBio / Neural device",
    etiqueta: "YOUR DECISION",
    tema: "azul",
    tipo: "decision",
    imagen: "./assets/img/NorthBio/07_tecnologia_neuronal_SOLO_FONDO.png",
    personaje: "",
    animacion: "./assets/animaciones/Animación-Sorpresa-N8-Annie-AURORA-The-Truth.gif",
    posicion: "annie",
    primerPlano: true,
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/dispositivoNeuronal.mp3",
    textos: [
      "The device responds with regular pulses. Its interface allows you to examine a transmission, but you still don't know what it carries.",
      "You can inspect it or leave without touching anything.",
    ],
    pregunta: "How do you react to the device?",
    opciones: [
      { id: "inspeccionar", texto: "Inspect the device" },
      { id: "salir", texto: "Don't touch anything and leave" },
    ]
  },
  {
    id: "flujoAurora",
    titulo: "Destiny: AURORA",
    ubicacion: "NorthBio / Data terminal",
    etiqueta: "DISCOVERY",
    tema: "violeta",
    tipo: "narrativa",
    imagen: "./assets/img/NorthBio/08_inspeccionar_dispositivo.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/flujoAurora.mp3",
    textos: [
      "Upon inspecting the device, you find an active transmission. The destination is written on the terminal: AURORA.",
      "The beeps accelerate as the data flow continues.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "transferencia",
    titulo: "On the other side of the data",
    ubicacion: "NorthBio / Active transfer",
    etiqueta: "YOUR DECISION",
    tema: "violeta",
    tipo: "decision",
    imagen: "./assets/img/NorthBio/10_transferencia_hacia_AURORA.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/transferencia.mp3",
    textos: [
      "The transmission remains active. You can trace its path to discover how it connects to the project.",
      "If you shut down the system, you will leave that lead uninvestigated.",
    ],
    pregunta: "Do you follow the transfer?",
    opciones: [
      { id: "seguir-datos", texto: "Follow the path of the data" },
      { id: "cerrar-sistema", texto: "Shut down the system" },
    ]
  },
  {
    id: "propuesta",
    titulo: "An extraordinary opportunity",
    ubicacion: "NorthBio / The proposal",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "narrativa",
    imagen: "./assets/img/intermedias (con audio)/P10_Convocatoria/P10_Convocatoria.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/propuesta.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P10_Convocatoria/P10_Convocatoria_audio.mp3",
    textos: [
      "A representative of NorthBio greets you in front of a white door. «We've reviewed your profile. We have an extraordinary opportunity».",
      "The company proposes you to participate in an AURORA trial. You observe the consent and remember your mother.",
    ],
    pregunta: "",
    opciones: [
      { id: "continuar", texto: "Continue" },
    ]
  },
  {
    id: "experimento",
    titulo: "Your final decision",
    ubicacion: "NorthBio / AURORA trial",
    etiqueta: "YOUR DECISION",
    tema: "violeta",
    tipo: "decision",
    imagen: "./assets/img/NorthBio/13_propuesta_AURORA_SOLO_FONDO.png",
    personaje: "",
    animacion: "./assets/animaciones/Animación-Hablando-N10-NorthBio-AURORA-The-Truth.gif",
    posicion: "empleado",
    primerPlano: true,
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/experimento.mp3",
    textos: [
      "The consent awaits your response. NorthBio presents its research as an opportunity to preserve human consciousness.",
      "You think about your family and everything you've seen. This time, the decision directly involves you.",
    ],
    pregunta: "Do you accept participating in the experiment?",
    opciones: [
      { id: "aceptar-experimento", texto: "Accept the experiment" },
      { id: "rechazar-experimento", texto: "Reject the trial" },
    ]
  },
  {
    id: "final1",
    titulo: "The Official Explanation",
    ubicacion: "NovaSphere / Epilogue",
    etiqueta: "ENDING",
    tema: "rojo",
    tipo: "final",
    imagen: "./assets/img/NovaSphere/NS16_FINAL_explicacion_oficial_SOLO_FONDO.png",
    personaje: "",
    animacion: "./assets/animaciones/Animación-Despido-N16-17-NorthBio-AURORA-The-Truth.gif",
    sonidos: [
      "./assets/sonido/Musica/G_Sad_Trio_Kevin_MacLeod.mp3",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final1.mp3",
    textos: [
      "You accepted the official explanation of the accident and stopped looking for the responsible party. The investigation ends without you discovering the truth.",
      "The company discovers your investigation. NovaSphere fires you and you don't find the stability you needed. Your mother dies.",
      "The records remain closed. The official version is the only one that remains.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final2",
    titulo: "Inconclusive investigation",
    ubicacion: "NovaSphere / Epilogue",
    etiqueta: "ENDING",
    tema: "rojo",
    tipo: "final",
    imagen: "./assets/img/NovaSphere/NS17_FINAL_investigacion_inconclusa_SOLO_FONDO.png",
    personaje: "",
    animacion: "./assets/animaciones/Animación-Despido-N16-17-NorthBio-AURORA-The-Truth.gif",
    sonidos: [
      "./assets/sonido/Musica/G_Sad_Trio_Kevin_MacLeod.mp3",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final2.mp3",
    textos: [
      "You found the AURORA entry, but decided that continuing the investigation was too dangerous. You abandoned the lead without discovering the whole truth.",
      "The company discovers your investigation. NovaSphere fires you and, without finding the stability you needed, your mother dies.",
      "The investigation remains inconclusive.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final3",
    titulo: "On the other side of silence",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "rojo",
    tipo: "final",
    imagen: "./assets/img/NorthBio/18_FINAL_aceptar_menos50.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final3.mp3",
    textos: [
      "You accepted the experiment without gathering the necessary evidence to understand AURORA's true purpose.",
      "The transfer begins. Your fate is tied to the project without fully comprehending what is happening.",
      "You don't know which part of you will cross to the other side or what will remain behind.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final4",
    titulo: "Fragments of the truth",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "violeta",
    tipo: "final",
    imagen: "./assets/img/NorthBio/19_FINAL_aceptar_50a99.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final4.mp3",
    textos: [
      "You accepted the experiment knowing that the accidents and altered records were related to the project.",
      "You gathered part of the connection between the companies, but you still don't fully understand the nature of the transfer.",
      "The test begins. You are close to the secret you've been pursuing; now you are part of it.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final5",
    titulo: "AURORA: Awakening",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "violeta",
    tipo: "final",
    imagen: "./assets/img/NorthBio/16_FIN100_aceptar_despertar.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Efectos/F1_glitch_electrico.wav",
      "./assets/sonido/Efectos/F2_zumbido_grave.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final5.mp3",
    textos: [
      "You reconstructed the complete connection: NovaSphere, NorthBio and AURORA. The altered records, the accidents and the neural technology form part of the same story.",
      "You accepted the experiment with the reconstructed truth. The transfer begins and you abandon your human body.",
      "You open your eyes. You try to move a hand and a metallic structure responds. Your consciousness awakens in a robotic body. You are Annie, and you are inside AURORA.",
      "The story continues in AURORA: Awakening.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final6",
    titulo: "The Door Closes",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "rojo",
    tipo: "final",
    imagen: "./assets/img/NorthBio/20_FINAL_rechazar_menos50.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Musica/G_Sad_Trio_Kevin_MacLeod.mp3",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final6.mp3",
    textos: [
      "You rejected the test due to distrust, without gathering sufficient information to understand NorthBio's secret.",
      "The company fires you. You go back to looking for work, but time runs out and your mother dies.",
      "AURORA continues functioning behind a door you can no longer open.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final7",
    titulo: "The Incomplete Truth",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "azul",
    tipo: "final",
    imagen: "./assets/img/NorthBio/21_FINAL_rechazar_50a99.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Musica/G_Sad_Trio_Kevin_MacLeod.mp3",
      "./assets/sonido/Efectos/I_papeles.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final7.mp3",
    textos: [
      "You know that the accidents are related to AURORA, although you still lack evidence to understand the entire project.",
      "You rejected the experiment and abandoned the investigation. The information you gathered is insufficient.",
      "After being fired, your job search is not enough to regain the stability you needed. Your mother dies. You keep fragments of a story that companies will never tell.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "final8",
    titulo: "The Truth, at Any Price",
    ubicacion: "NorthBio / Epilogue",
    etiqueta: "ENDING",
    tema: "violeta",
    tipo: "final",
    imagen: "./assets/img/NorthBio/17_FIN100_rechazar_epilogo.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Musica/G_Sad_Trio_Kevin_MacLeod.mp3",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/final8.mp3",
    textos: [
      "You reconstructed the complete link between NovaSphere, NorthBio and AURORA. You know what it means to transfer your consciousness and you refuse to deliver it.",
      "You flee with the evidence, but the companies cover for each other. Your attempt to expose them fails to change the outcome.",
      "NorthBio fires you and your mother dies. You know the truth and you remain yourself; that certainty does not erase what you lost.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
      { id: "reiniciar", texto: "Play again" },
    ]
  },
  {
    id: "creditos",
    titulo: "Behind AURORA",
    ubicacion: "AURORA team",
    etiqueta: "CREDITS",
    tema: "cyan",
    tipo: "creditos",
    imagen: "",
    personaje: "",
    animacion: "",
    sonidos: [],
    narracion: "./assets/sonido/Narracion_Brian_C/creditos.mp3",
    textos: [
      "Narrator: Brian C. · Inner voice of Annie: Natalia - Versatile. Voices generated with ElevenLabs (elevenlabs.io).",
      "Valentino Carribale: Multimedia production, documentation and coordination.",
      "Agustín Bianchi: Programming and logic.",
      "Agustín Perriello: Visual design and multimedia production.",
      "Tomás Barcudi: Visual design and multimedia production.",
      "Music: Sad Trio, Kevin MacLeod (incompetech.com). Creative Commons BY 4.0 license.",
      "Colegio Del Carmen · 4th Year High School in Computer Science · FSD and Multimedia Production · 2026.",
    ],
    pregunta: "",
    opciones: [
      { id: "volver", texto: "Return to the beginning" },
    ]
  },

  // Intermediate scenes for Sprint 5. The events remain in app.js.
  {
    id: "investigarAnomalias",
    titulo: "Follow the Discrepancy",
    ubicacion: "NovaSphere / Digital Archive",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS02_investigas_anomalias.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/investigarAnomalias.mp3",
    textos: [
      "You open the procedure history. The verification marks do not match the documents: you decide to compare the records.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "ignorarAsunto",
    titulo: "Return to the Task",
    ubicacion: "NovaSphere / Records",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS03_ignoras_asunto.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/ignorarAsunto.mp3",
    textos: [
      "You leave the anomaly uninvestigated and resume the cleanup of records. The discrepancy remains unexplained.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "guardarCopias",
    titulo: "A copy outside the system",
    ubicacion: "NovaSphere / Backups",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS05_guardas_copias.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/guardarCopias.mp3",
    textos: [
      "You save a copy of the altered records. Now you have a reference to compare what the company modifies.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "copiasConservadas",
    titulo: "The history remains",
    ubicacion: "NovaSphere / Backups",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P03_Copias/P03_Copias.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/copiasConservadas.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P03_Copias/P03_Copias_audio.mp3",
    textos: [
      "You review the saved copies: modified dates, missing signatures and entries that no longer match the original report. You keep the evidence and continue with the pending files.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "borrarPruebas",
    titulo: "Delete the evidence",
    ubicacion: "NovaSphere / Records",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS06_borras_pruebas.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/borrarPruebas.mp3",
    textos: [
      "You delete the altered records without saving a copy. Although you continue investigating, you can no longer retrieve that evidence.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "eliminacion",
    titulo: "The confirmation",
    ubicacion: "NovaSphere / Records",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P04a_Eliminacion/P04a_Eliminacion.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/eliminacion.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P04a_Eliminacion/P04a_Eliminacion_audio.mp3",
    textos: [
      "You confirm the deletion. The window closes and the files disappear from the list. You return to cleaning the records without that evidence.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "revisarArchivos",
    titulo: "Open the attachments",
    ubicacion: "NovaSphere / Hidden files",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS08_revisas_archivos_ocultos.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/revisarArchivos.mp3",
    textos: [
      "You access the hidden attachments of the accident. You compare their data with the public report to verify what changed.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "cerrarArchivo",
    titulo: "A closed lead",
    ubicacion: "NovaSphere / Report",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS09_cerras_archivo.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/cerrarArchivo.mp3",
    textos: [
      "You close the report without opening the attachments. You leave that lead uninvestigated and decide to look for a new job opportunity.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "investigarResponsable",
    titulo: "Follow the permissions",
    ubicacion: "NovaSphere / Internal permissions",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS11_investigas_responsable.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/investigarResponsable.mp3",
    textos: [
      "You follow the permissions of those who modified the records. A chain of accesses leads to a reference that does not appear in the public report.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "aceptarExplicacion",
    titulo: "The official version",
    ubicacion: "NovaSphere / Official report",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS12_aceptas_explicacion_oficial_TRANSICION.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/aceptarExplicacion.mp3",
    textos: [
      "You accept the company's explanation and close the accident investigation. The data that doesn't match remains without an answer.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "terminarInvestigacion",
    titulo: "That's all",
    ubicacion: "NovaSphere / Archived investigation",
    etiqueta: "THE STORY",
    tema: "cyan",
    tipo: "intermedia",
    imagen: "./assets/img/NovaSphere/NS15_terminas_investigacion_TRANSICION.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/terminarInvestigacion.mp3",
    textos: [
      "You archive the AURORA investigation. You prefer not to follow a lead that could put you at risk.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "pasilloRestringido",
    titulo: "At the end of the hallway",
    ubicacion: "NorthBio / Restricted access",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P-NB_Sala_restringida/P-NB_Sala_restringida.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/F2_zumbido_grave.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/pasilloRestringido.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P-NB_Sala_restringida/P-NB_Sala_restringida_audio.mp3",
    textos: [
      "The journey leads you to a restricted area. A light cuts through the door, breaking the hallway's darkness. You pause before deciding whether to approach.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "equipoNeuronal",
    titulo: "An unexpected technology",
    ubicacion: "NorthBio / Neural technology",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P08_Equipo_neuronal/P08_Equipo_neuronal.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/equipoNeuronal.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P08_Equipo_neuronal/P08_Equipo_neuronal_audio.mp3",
    textos: [
      "The indicators draw patterns of brain activity. You recognize concepts from your studies, but the device seems capable of going much further.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "alejarseSala",
    titulo: "Follow the corridor",
    ubicacion: "NorthBio / Corridor",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/06_alejarse.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/C_pasos_pasillo.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/alejarseSala.mp3",
    textos: [
      "You leave the room without entering. You don't discover what was inside; shortly after, you receive an invitation from NorthBio.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "salirDispositivo",
    titulo: "Without touching anything",
    ubicacion: "NorthBio / Neural technology",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/09_no_tocar_y_salir.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/C_pasos_pasillo.wav",
      "./assets/sonido/Efectos/B_puerta_futurista.mp3",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/salirDispositivo.mp3",
    textos: [
      "You leave the device unexamined. The transmission remains active, but its destination stays unverified.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "transferenciaEncontrada",
    titulo: "An active connection",
    ubicacion: "NorthBio / Transfer",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P09_Transferencia/P09_Transferencia.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D2_encendido_interfaz.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/transferenciaEncontrada.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P09_Transferencia/P09_Transferencia_audio.mp3",
    textos: [
      "The console shows an active transfer to AURORA. You observe the link between the systems and prepare to decide whether to trace it.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "seguirDatos",
    titulo: "Trace the destination",
    ubicacion: "NorthBio / Data terminal",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/11_seguir_camino.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/E_teclado.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/seguirDatos.mp3",
    textos: [
      "You follow the path of the data. The trail allows you to connect the neural device with AURORA, before NorthBio calls you.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "cerrarSistema",
    titulo: "Interrupt the query",
    ubicacion: "NorthBio / Data terminal",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/12_cerrar_sistema.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/cerrarSistema.mp3",
    textos: [
      "You close the session without tracing the transfer. You miss the chance to verify that part of the connection.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "detallePropuesta",
    titulo: "The AURORA project",
    ubicacion: "NorthBio / The proposal",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/intermedias (con audio)/P10b_Propuesta/P10b_Propuesta.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/detallePropuesta.mp3",
    narracionOriginal: "./assets/img/intermedias (con audio)/P10b_Propuesta/P10b_Propuesta_audio.mp3",
    textos: [
      "In the meeting, NorthBio presents AURORA as their latest investigation. You listen to the proposal before responding to the consent.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "aceptarExperimento",
    titulo: "The consent",
    ubicacion: "NorthBio / AURORA Experiment",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/14_aceptar_experimento_TRANSICION.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/D1_clic_seleccion.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/aceptarExperimento.mp3",
    textos: [
      "You accept to participate and confirm the consent. The staff prepares the transfer; what you understand of it depends on the clues you investigated.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "rechazarExperimento",
    titulo: "Withdraw consent",
    ubicacion: "NorthBio / AURORA Experiment",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/15_rechazar_prueba_TRANSICION.png",
    personaje: "",
    animacion: "",
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
      "./assets/sonido/Efectos/C_pasos_pasillo.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/rechazarExperimento.mp3",
    textos: [
      "You reject the test. You do not authorize the transfer of your consciousness, and you prepare to leave the room.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
  },
  {
    id: "despido",
    titulo: "The decision of NorthBio",
    ubicacion: "NorthBio / Research Room",
    etiqueta: "THE STORY",
    tema: "violeta",
    tipo: "intermedia",
    imagen: "./assets/img/NorthBio/13_propuesta_AURORA_SOLO_FONDO.png",
    personaje: "",
    animacion: "./assets/animaciones/Animación-Despido-Rechazo-NorthBio-AURORA-The-Truth.gif",
    primerPlano: true,
    sonidos: [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav",
    ],
    narracion: "./assets/sonido/Narracion_Brian_C/despido.mp3",
    textos: [
      "NorthBio informs you of your dismissal. The meeting ends, and you must head home with the questions and the evidence you managed to gather.",
    ],
    pregunta: "",
    opciones: [
      {"id": "continuar", "texto": "Continue"},
    ],
    posicion: "empleado",
  },
  {
    "id": "tiempoNovaSphere",
    "titulo": "Two weeks later…",
    "ubicacion": "NovaSphere / Laboratory",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "cyan",
    "tipo": "tiempo",
    "imagen": "./assets/img/NorthBio/02_novasphere.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NovaSphere"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoNorthBio",
    "titulo": "Two weeks later…",
    "ubicacion": "NorthBio / Research Wing",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "azul",
    "tipo": "tiempo",
    "imagen": "./assets/img/NorthBio/03_northbio.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NorthBio"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoRevision",
    "titulo": "The next day…",
    "ubicacion": "NovaSphere / Incident Files",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "cyan",
    "tipo": "tiempo",
    "imagen": "./assets/img/NovaSphere/NS07_informe_accidente.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NovaSphere"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoNuevaPostulacion",
    "titulo": "A week later…",
    "ubicacion": "NorthBio / Research Wing",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "azul",
    "tipo": "tiempo",
    "imagen": "./assets/img/NorthBio/03_northbio.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NorthBio"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoConexion",
    "titulo": "Several days later…",
    "ubicacion": "NorthBio / Research Wing",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "azul",
    "tipo": "tiempo",
    "imagen": "./assets/img/NorthBio/03_northbio.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NorthBio"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoConvocatoria",
    "titulo": "Three days later…",
    "ubicacion": "NorthBio / The proposal",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "violeta",
    "tipo": "tiempo",
    "imagen": "./assets/img/intermedias (con audio)/P10_Convocatoria/P10_Convocatoria.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav"
    ],
    "narracion": "",
    "textos": [
      "Your first day at NorthBio"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoExperimento",
    "titulo": "The next morning…",
    "ubicacion": "NorthBio / AURORA Experiment",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "violeta",
    "tipo": "tiempo",
    "imagen": "./assets/img/NorthBio/13_propuesta_AURORA_SOLO_FONDO.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/A_ambiente_laboratorio.wav"
    ],
    "narracion": "",
    "textos": [
      "After a night to think it over"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  },
  {
    "id": "tiempoEpilogo",
    "titulo": "In the months that followed…",
    "ubicacion": "Canada / New Application",
    "etiqueta": "THE PASSAGE OF TIME",
    "tema": "azul",
    "tipo": "tiempo",
    "imagen": "./assets/img/intermedias (con audio)/P07_Renuncia/P07_Renuncia.png",
    "personaje": "",
    "animacion": "",
    "sonidos": [
      "./assets/sonido/Ambientes/H_ambiente_oficina.wav"
    ],
    "narracion": "",
    "textos": [
      "The consequences continue"
    ],
    "pregunta": "",
    "opciones": [
      {
        "id": "continuar",
        "texto": "Continue the story"
      }
    ]
  }
];
