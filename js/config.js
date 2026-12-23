/* ==========================================================
   ✏️  AQUÍ PERSONALIZAS TODA LA PÁGINA (textos, canciones, foto)
   Solo cambia lo que está entre comillas. No borres comas ni llaves.
   ========================================================== */
window.CONFIG = {

  /* ---------- SORPRESA FINAL ---------- */
  contrasena: "28122026",                    // contraseña para abrir el regalo final
  pista: "Pista: una fecha muy especial (DDMMAAAA) 💌",
  fotoSorpresa: "photos/sorpresa.jpg",       // tu foto: ponla en la carpeta photos con este nombre
  textoFoto: "Feliz Navidad, mi amor ♥",     // frase que aparece debajo de la foto

  /* ---------- CANCIONES ----------
     1) Copia tus .mp3 a la carpeta "music" y agrégalos aquí abajo.
     2) O, desde la página, toca la nota ♪ de arriba y usa "＋ Agregar canción"
        (se guardan en ese teléfono).
     Ejemplo:
       { titulo: "Nuestra Canción", artista: "Artista", archivo: "music/nuestra-cancion.mp3" },
  */
  canciones: [
    // { titulo: "Nuestra Canción", artista: "", archivo: "music/cancion1.mp3" },
    // { titulo: "Otra canción",    artista: "", archivo: "music/cancion2.mp3" },
      { titulo: "Pikito",           artista: "",                archivo: "music/pikito.mp3" },
    { titulo: "Always Forever",   artista: "Cults",           archivo: "music/Cults - Always Forever.mp3" },
    { titulo: "Entombed",         artista: "Deftones",        archivo: "music/Deftones - Entombed.mp3" },
    { titulo: "Manos en el ano",  artista: "",                archivo: "music/Manos en el ano.mp3" },
    { titulo: "Reflections",      artista: "The Neighbourhood", archivo: "music/The Neighbourhood - Reflections.mp3" },
  ],

  /* ---------- NUESTRA HISTORIA ----------
     Un solo recuadro: escribe tu historia en "texto".
     - Para varios renglones/párrafos puedes escribir entre comillas invertidas ` `
       (la tecla junto a la tecla Enter) y dar Enter normalmente, o usar \n en el texto.
     - titulo: déjalo vacío ("") si no quieres título.
     - foto: opcional, ej. "photos/historia.jpg"
     - fechaInicio: día en que empezaron (AAAA-MM-DD) para mostrar "Llevamos X días juntos".
       Déjalo vacío ("") si no quieres contador.
  */
  fechaInicio: "",
  historia: {
    titulo: "Nuestra historia",
    texto: `Escribe aquí tu historia...

Puedes escribir todos los párrafos que quieras.`,
    foto: ""
  },

  /* ---------- REGALOS (son 7 y se abren al tocarlos) ----------
     "nombre" ya no se ve en la pantalla de regalos: solo aparece como título cuando se abre.
     estilo: "pink" | "green" | "red" | "check"   (color del papel)
     icono: un emoji, o "svg:hydrangea" / "svg:candy"
     foto: opcional, ej. "photos/regalo1.jpg" (aparece dentro del regalo al abrirlo)
  */
  regalos: [
    { nombre: "Rosas Hydrangea", estilo: "pink", icono: "svg:hydrangea",
      mensaje: "Estas flores son para ti, porque nadie las merece más.\nCada pétalo guarda un “gracias por existir” escondido. 💗", foto: "" },
    { nombre: "Turin de Menta", estilo: "green", icono: "svg:candy",
      mensaje: "Dulce, fresquito y especial… como tú.\nContigo hasta lo más sencillo sabe a Navidad. 🎄", foto: "" },
    { nombre: "Enchiladas Suizas", estilo: "red", icono: "🍽️",
      mensaje: "Una mesa para dos, buena comida y tu risa:\nese es mi plan favorito del mundo. ❤️", foto: "" },
    { nombre: "Saturno", estilo: "green", icono: "🪐",
      mensaje: "Te quiero hasta Saturno, con todo y sus anillos.\nY si algún día me pides la luna, también le echo ganas. 🪐", foto: "" },
    { nombre: "Kinder del Bueno", estilo: "check", icono: "🍫",
      mensaje: "Lo bueno se comparte… pero este te lo doy entero,\nporque eres lo mejor que me ha pasado. 🍫", foto: "" },
    { nombre: "Kiwi, Fresas y Uvas Verdes", estilo: "green", icono: "🥝🍓🍇",
      mensaje: "Porque me encanta consentirte con lo que te gusta.\nSiempre habrá un detalle rico esperándote. 🍓", foto: "" },
    { nombre: "Tarta de Mermelada", estilo: "pink", icono: "🍰",
      mensaje: "Una rebanada de cielo para la persona más dulce de mi vida.\nHecha con mucho amor (y mucha mermelada). 🍰", foto: "" }
  ],

  /* ---------- RAZONES POR LAS QUE TE AMO ---------- */
  razones: [
    "Porque tu sonrisa me arregla hasta el peor día.",
    "Por la forma tan bonita en que me miras.",
    "Porque contigo me siento en casa.",
    "Por tu risa, la que más me gusta en el mundo.",
    "Porque me haces querer ser mejor cada día.",
    "Por cuidarme incluso cuando no me doy cuenta.",
    "Porque contigo hasta lo cotidiano es bonito.",
    "Por tu ternura con todos los que quieres.",
    "Por todos los planes que todavía nos faltan.",
    "Porque eres mi persona favorita y mi mejor compañía.",
    "Porque me enseñaste lo que es amar de verdad.",
    "Por existir, y por haberte cruzado en mi camino."
  ],

  /* ---------- CARTA ---------- */
  carta: {
    sobre: "Para ti ♥",
    texto:
"Mi amor:\n\n" +
"No sabía cómo darte las gracias por todo lo que haces por mí, así que armé este pequeño rincón de Navidad solo para ti.\n\n" +
"Gracias por existir, por hacerme sonreír y por estar siempre. Contigo aprendí que la felicidad vive en las cosas sencillas: un mensaje a media tarde, una risa compartida, un abrazo justo cuando más lo necesito.\n\n" +
"Quiero seguir creando recuerdos contigo y cuidando todo lo que tenemos. Vienen muchas Navidades más, y quiero pasarlas todas a tu lado.\n\n" +
"Feliz Navidad, mi amor. Te amo hoy, mañana y siempre.",
    firma: "Con todo mi amor ♥"
  }
};
