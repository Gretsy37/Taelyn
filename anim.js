// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "TIENE QUE SER CONTIGO", time: 3, duration: 4 },
  { text: "SOLO ESTANDO A TU LADO", time: 6, duration: 4 },
  { text: "PODEMOS LOGRAR CUALQUIER COSA, VERDAD?", time: 10, duration: 5 },
  { text: "EN LA NOCHE DE LUNA LLENA", time: 15, duration: 4 },
  { text: "TE MIRABA A TI <3", time: 19, duration: 3 },
  { text: "ERA COMO UNA ESCENA DE PELÍCULA", time: 22, duration: 4 },
  { text: "SUSURRANDONOS NUESTROS VERDADEROS SENTIMIENTOS", time: 26, duration: 4 },
  { text: "UN SUEÑO MÁS GRANDE QUE ESA LUNA", time: 30, duration: 4 },
  { text: "HA BROTADO EN MI CORAZÓN", time: 34, duration: 4 },
  { text: "LA LUZ DE LA LUNA BRILLA MÁS", time: 38, duration: 4 },
  { text: "UNA NOCHE DE OTOÑO QUE NO PUEDO OLVIDAR (PRIMAVERA JAHSAHJ)", time: 42, duration: 4 },
  { text: "NO ES ALGUIEN MÁS", time: 46, duration: 4 },
  { text: "TIENE QUE SER CONTIGO", time: 50, duration: 4 },
  { text: "SOLO ESTANDO A TU LADO", time: 54, duration: 3 },
  { text: "PODEMOS LOGRAR CUALQUIER COSA, VELDA?", time: 57, duration: 4 },
  { text: "TUS OJOS QUE ME MIRAN", time: 61, duration: 4 },
  { text: "LOS OJOS EN LOS QUE TE REFLEJAS", time: 65, duration: 4 },
  { text: "DE MANERA MISTERIOSA", time: 69, duration: 2 },
  { text: "ESTA NOCHE NO PUEDO DESVIAR LA MIRADA, ESTOY CAUTIVADO Uuuhh", time: 71, duration: 6 },
  { text: "PARA SER SINCERO (AMAI)", time: 77, duration: 4 },
  { text: "ANTES NO CREIA EN MI MISMO (REAL)", time: 81, duration: 4 },
  { text: "DE ALGUNA MANERA", time: 85, duration: 4 },
  { text: "PERO AL CONOCERTE", time: 89, duration: 4 },
  { text: "CADA VEZ QUE NOS TOMAMOS DE LAS MANOS", time: 93, duration: 4 },
  { text: "CADA VEZ QUE NUESTROS CORAZONES SE TOCAN", time: 97, duration: 4 },
  { text: "AHORA REALMENTE PIENSO QUE", time: 101, duration: 4 },
  { text: "NO HAY NADA QUE NO PODAMOS LOGRAR", time: 105, duration: 4 },
  { text: "NO ES ALGUIEN MÁS", time: 109, duration: 3 },
  { text: "TIENE QUE SER CONTIGO", time: 112, duration: 4 },
  { text: "SOLO ESTANDO A TU LADO", time: 116, duration: 3 },
  { text: "PODEMOS LOGRAR CUALQUIER COSA, VERDAD?", time: 119, duration: 5 },
  { text: "EL SONIDO DE LOS INSECTOS RESUENA", time: 124, duration: 4 },
  { text: "LA BRISA FRESCA DE LA NOCHE SOPLA", time: 128, duration: 4 },
  { text: "TODO ES TAN PERFECTO", time: 132, duration: 3 },
  { text: "QUE ESTA NOCHE NOS ABRAZA POR COMPLETO", time: 135, duration: 6 },
  { text: "COMUNICALO", time: 141, duration: 1 },
  { text: "UNA Y OTRA", time: 142, duration: 2 },
  { text: "UNA Y OTRA", time: 144, duration: 2 },
  { text: "UNA Y OTRA", time: 146, duration: 2 },
  { text: "UNA Y OTRA VEZ", time: 148, duration: 5 },
  { text: "ESOS MISMOS SENTIMIENTOS", time: 153, duration: 3 },
  { text: "NOSOTROS", time: 156, duration: 1 },
  { text: "UNA Y OTRA", time: 157, duration: 2 },
  { text: "UNA Y OTRA", time: 159, duration: 2 },
  { text: "UNA Y OTRA", time: 161, duration: 3 },
  { text: "Y OTRA", time: 164, duration: 1 },
  { text: "Y OTRA VEZ", time: 165, duration: 3 },
  { text: "EXPANDIMOS NUESTROS SUEÑOS", time: 168, duration: 3 },
  { text: "NO ES ALGUIEN MÁS", time: 171, duration: 4 },
  { text: "TIENE QUE SER CONTIGO", time: 175, duration: 4 },
  { text: "SOLO ESTANDO A TU LADO", time: 179, duration: 2 },
  { text: "PODEMOS LOGRAR CUALQUIER COSA", time: 181, duration: 6 },
  { text: "TUS OJOS ME MIRAN", time: 187, duration: 5 },
  { text: "LOS OJOS EN LOS QUE TE REFLEJAS", time: 192, duration: 3 },
  { text: "DE MANERA MISTERIOSA", time: 195, duration: 2 },
  { text: "ESTA NOCHE NO PUEDO DESVIAR LA MIRADA, ESTOY CAUTIVADO", time: 197, duration: 5 },
  { text: "SI LLEGASTE HASTA ACA PON EL STICKER DEL EMOJI CON EL DEDO EN LA BOCA HWSHDGASHGDH", time: 204, duration: 7 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  
  // Buscar la línea actual con duración personalizada
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + line.duration
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
ion