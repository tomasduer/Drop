import type { CommunityReview } from "./explore-data";
import airbagVivo from "@/assets/airbag-vivo.webp";
import airbagBanda from "@/assets/airbag-banda.webp";
import arjonaRed from "@/assets/arjona-red.webp";
import arjonaHero from "@/assets/arjona-hero.webp";
import crowd from "@/assets/event-crowd.jpg";
import lali12 from "@/assets/lali-12.png.asset.json";
import lali14 from "@/assets/lali-14.png.asset.json";
import laliCover from "@/assets/album-cover.png.asset.json";
import pcCover from "@/assets/pc-vinilo.webp";

// Reseñas de ejemplo de canciones y shows, para que la sección no arranque vacía.
// Se muestran solo cuando la comunidad todavía no publicó reseñas de ese tipo.
// Redondeado al día, así el servidor y el navegador calculan la misma fecha (y el mismo orden).
const DAY = 86_400_000;
const daysAgo = (n: number) => new Date(Math.floor(Date.now() / DAY) * DAY - n * DAY + 15 * 3_600_000).toISOString();

export const DEMO_REVIEWS: CommunityReview[] = [
  {
    id: "demo-show-airbag", user_id: "demo", author_name: "agus.en.vivo", subject_type: "show", subject_id: "demo-airbag-velez",
    subject_title: "El Club de la Pelea · Vélez", subject_artist: "Airbag", subject_image: null, rating: 5, created_at: daysAgo(3),
    text: "Tres horas de show y no bajaron nunca la intensidad. Cuando arrancó \"Por mil noches\" se cayó el estadio. El sonido impecable desde la platea.",
    extras: { photos: [airbagVivo, crowd, airbagBanda], venue: "Estadio Vélez Sarsfield, CABA", date: daysAgo(4).slice(0, 10), song: { id: 9_001, title: "Por mil noches", artist: "Airbag", cover: airbagBanda } },
  },
  {
    id: "demo-show-arjona", user_id: "demo", author_name: "valen.setlist", subject_type: "show", subject_id: "demo-arjona-seco",
    subject_title: "Seco Tour", subject_artist: "Ricardo Arjona", subject_image: null, rating: 4, created_at: daysAgo(6),
    text: "Íntimo y con muchas historias entre canción y canción. Lloré con \"Señora de las cuatro décadas\".",
    extras: { photos: [arjonaRed, arjonaHero], venue: "Movistar Arena, CABA", date: daysAgo(7).slice(0, 10), song: { id: 9_002, title: "Señora de las cuatro décadas", artist: "Ricardo Arjona", cover: arjonaHero } },
  },
  {
    id: "demo-show-lali", user_id: "demo", author_name: "luli.primera.fila", subject_type: "show", subject_id: "demo-lali-river",
    subject_title: "Disciplina Tour", subject_artist: "LALI", subject_image: null, rating: 5, created_at: daysAgo(12),
    text: "La producción, los cambios de vestuario, el cuerpo de baile. LALI es otra liga en vivo.",
    extras: { photos: [lali12.url, lali14.url], venue: "Estadio River Plate, CABA", date: daysAgo(14).slice(0, 10), song: { id: 9_003, title: "Disciplina", artist: "LALI", cover: lali12.url } },
  },
  {
    id: "demo-song-fanatico", user_id: "demo", author_name: "sofi.drops", subject_type: "song", subject_id: "demo-song-fanatico",
    subject_title: "Fanático", subject_artist: "LALI", subject_image: laliCover.url, rating: 5, created_at: daysAgo(2),
    text: "El estribillo no se te va más de la cabeza. Hit absoluto.",
    extras: { song: { id: 9_004, title: "Fanático", artist: "LALI", cover: laliCover.url } },
  },
  {
    id: "demo-song-dillom", user_id: "demo", author_name: "nico.tracks", subject_type: "song", subject_id: "demo-song-munecas",
    subject_title: "Muñecas", subject_artist: "Dillom", subject_image: pcCover, rating: 4, created_at: daysAgo(5),
    text: "Arranca tranqui y explota. La letra pega fuerte, de lo mejor de Por cesárea.",
    extras: { song: { id: 9_005, title: "Muñecas", artist: "Dillom", cover: pcCover } },
  },
];

// Reseñas de ejemplo de todo tipo de artistas (no solo los que tienen drop), para que la
// sección se sienta viva. Las tapas y fotos se buscan en el catálogo musical (getReviewCovers).
export type CoverLookup = { type: "album" | "track" | "artist"; q: string; artist: string };
export const DEMO_COVER_LOOKUPS: Record<string, CoverLookup> = {};

type Kind = "album" | "song" | "show";
function review(id: string, author: string, kind: Kind, title: string, artist: string, rating: number, days: number, text: string, venue?: string): CommunityReview {
  const key = `demo-${id}`;
  DEMO_COVER_LOOKUPS[key] = kind === "show" ? { type: "artist", q: artist, artist } : { type: kind === "album" ? "album" : "track", q: `${artist} ${title}`, artist };
  return {
    id: key, user_id: "demo", author_name: author, subject_type: kind, subject_id: key, subject_title: title, subject_artist: artist,
    subject_image: null, rating, created_at: daysAgo(days), text,
    extras: venue ? { venue, date: daysAgo(days + 1).slice(0, 10) } : null,
  };
}

export const CATALOG_REVIEWS: CommunityReview[] = [
  // Álbumes
  review("clics-modernos", "fede.vinilos", "album", "Clics modernos", "Charly García", 5, 1, "Lo puse en el tocadiscos de mi viejo y entendí todo. \"Nos siguen pegando abajo\" suena más actual que la mitad de lo que sale hoy. Un disco perfecto de punta a punta."),
  review("debi-tirar", "cami.reggaeton", "album", "DeBÍ TiRAR MáS FOToS", "Bad Bunny", 5, 2, "Pensé que iba a ser otro disco para perrear y terminé llorando con \"DtMF\". Lo de meter salsa y plena le salió redondo. Para mí el mejor de Benito."),
  review("hmhas", "mili.escucha", "album", "HIT ME HARD AND SOFT", "Billie Eilish", 4, 4, "Se escucha entero y en orden, no tiene relleno. \"BIRDS OF A FEATHER\" es la más pegadiza pero las que me volaron la cabeza son las de la segunda mitad."),
  review("166", "tomi_rap", "album", "166", "Milo J", 5, 5, "Es muy pibe y escribe como si tuviera 40 años. La producción es tranqui pero cada letra pega. Escuchalo con auriculares y de noche."),
  review("artaud", "lu.spinettiana", "album", "Artaud", "Luis Alberto Spinetta", 5, 7, "No hay mucho que agregar. Cada vez que lo escucho encuentro algo nuevo. \"Bajan\" me sigue erizando la piel."),
  review("gnx", "joaco.beats", "album", "GNX", "Kendrick Lamar", 4, 8, "Más directo que sus discos anteriores, menos conceptual, pero con una energía tremenda. \"Not Like Us\" ya era un himno y el resto del disco está a la altura."),
  review("antes-de-ameri", "agus.trap", "album", "Antes de Ameri", "Duki", 4, 10, "Duki volviendo a las raíces. Algunos temas me sobran pero cuando le pega, le pega fuerte. Ideal para la previa."),
  review("motomami", "flor.en.loop", "album", "MOTOMAMI", "ROSALÍA", 4, 11, "Al principio no lo entendí, lo sentí muy raro. A la tercera escucha me atrapó. \"SAOKO\" y \"CANDY\" no podrían ser más distintas y funcionan las dos."),
  review("cancion-animal", "rodri.rockero", "album", "Canción animal", "Soda Stereo", 5, 13, "El disco con el que me enamoré del rock. Las guitarras de Cerati en \"De música ligera\" son historia, pero escuchen \"Té para tres\"."),
  review("am", "pili.indie", "album", "AM", "Arctic Monkeys", 4, 15, "Lo escuché mil veces en el secundario y lo sigo escuchando. \"Do I Wanna Know?\" es de esos riffs que reconocés en un segundo."),
  review("un-mechon", "jaz.popera", "album", "Un mechón de pelo", "TINI", 4, 16, "El disco más personal de TINI. Se nota que lo escribió en un momento difícil. Menos hits de boliche y más letras para escuchar tranqui."),
  review("el-amor-despues", "marce.clasicos", "album", "El amor después del amor", "Fito Páez", 5, 19, "Es EL disco argentino. Treinta y pico de años y lo sigo cantando entero. \"Mariposa Tecknicolor\" en vivo es otra cosa."),
  review("jessico", "santi.babasonico", "album", "Jessico", "Babasónicos", 4, 22, "Canchero, raro y lleno de hits. \"Los calientes\" y \"El loco\" no envejecieron nada. Un antes y un después para la banda."),
  review("in-rainbows", "nacho.ondas", "album", "In Rainbows", "Radiohead", 5, 24, "El Radiohead más cálido. \"Weird Fishes\" es de las canciones más lindas que escuché en mi vida."),
  review("mp3", "belu.emilia", "album", ".mp3", "Emilia", 3, 27, "Divertido y bien producido, ideal para una fiesta. Le falta algún tema que se destaque más allá de los singles."),
  review("la-sintesis", "maxi.motorizado", "album", "La síntesis O'Konor", "El Mató a un Policía Motorizado", 5, 30, "Es como un abrazo. Guitarras sucias y letras simples que te parten. Es para escucharlo entero y a todo volumen con amigos."),
  review("future-nostalgia", "dani.pista", "album", "Future Nostalgia", "Dua Lipa", 4, 34, "Disco pop de principio a fin, sin un tema flojo. Te pone de buen humor en dos minutos."),
  // Canciones
  review("dtmf", "cami.reggaeton", "song", "DtMF", "Bad Bunny", 5, 1, "Me agarró desprevenida en el colectivo y tuve que hacerme la que tenía algo en el ojo. Una canción sobre valorar lo que tenés mientras lo tenés."),
  review("bzrp-52", "lucho.bzrp", "song", "Quevedo: Bzrp Music Sessions, Vol. 52", "Bizarrap", 4, 3, "Hay que reconocerle a Biza que este beat fue un fenómeno. Todavía hoy la ponen en cualquier fiesta y explota."),
  review("muchacha", "lu.spinettiana", "song", "Muchacha (ojos de papel)", "Almendra", 5, 6, "La primera canción que aprendí en guitarra. Es imposible escucharla sin sonreír."),
  review("not-like-us", "joaco.beats", "song", "Not Like Us", "Kendrick Lamar", 5, 9, "No hace falta seguir la pelea para disfrutarla. El beat de Mustard es adictivo y Kendrick está prendido fuego."),
  review("mamichula", "agus.trap", "song", "Mamichula", "Trueno", 4, 12, "Trueno y Nicki tienen una química tremenda. Liviana, alegre y se te queda pegada todo el día."),
  review("persiana", "rodri.rockero", "song", "Persiana americana", "Soda Stereo", 5, 14, "Ese arranque de bajo y batería. No importa la edad que tengas, te la sabés."),
  review("birds", "mili.escucha", "song", "BIRDS OF A FEATHER", "Billie Eilish", 4, 18, "La canción de amor más linda de los últimos años. Simple, dulce y con un estribillo que te acompaña todo el día."),
  review("irresponsables", "santi.babasonico", "song", "Irresponsables", "Babasónicos", 4, 25, "Adrián Dárgelos tiene un don para las frases. Esta es de las que suenan mejor a todo volumen en el auto."),
  review("as-it-was", "pili.indie", "song", "As It Was", "Harry Styles", 3, 31, "Pegadiza y linda, pero la escuché tanto que ya me cansé un poco. Igual en verano la vuelvo a poner seguro."),
  // Shows
  review("show-babasonicos", "santi.babasonico", "show", "Babasónicos en vivo", "Babasónicos", 5, 2, "Sonaron impecables y Dárgelos es un frontman de otro planeta. Cerraron con \"Putita\" y nadie se quería ir.", "Movistar Arena, CABA"),
  review("show-milo", "tomi_rap", "show", "Milo J en vivo", "Milo J", 5, 4, "Increíble cómo canta todo el estadio cada letra. Tuvo un momento acústico que fue lo mejor de la noche.", "Movistar Arena, CABA"),
  review("show-fito", "marce.clasicos", "show", "Fito Páez en vivo", "Fito Páez", 4, 9, "Tocó \"El amor después del amor\" entero y después un repaso de clásicos. Le faltó un poco de volumen al principio, después se acomodó.", "Hipódromo de Palermo, CABA"),
  review("show-nicki", "jaz.popera", "show", "Nicki Nicole en vivo", "Nicki Nicole", 4, 15, "Gran puesta en escena y mucha banda en vivo. Me hubiera gustado que tocara más temas viejos, pero la pasé genial.", "Movistar Arena, CABA"),
  review("show-motorizado", "maxi.motorizado", "show", "El Mató en vivo", "El Mató a un Policía Motorizado", 5, 20, "Pogo, abrazos y gente llorando con \"Chica de oro\". Lo más parecido a una misa que viví.", "Estadio Obras, CABA"),
  review("show-duki", "agus.trap", "show", "Duki en vivo", "Duki", 3, 28, "La energía estuvo buenísima, pero el sonido desde la tribuna era bastante malo. En el campo me dijeron que se escuchaba mejor.", "Estadio River Plate, CABA"),
];
