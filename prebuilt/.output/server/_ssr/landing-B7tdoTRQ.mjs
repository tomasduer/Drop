import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { l as logoNegativo } from "./drop-logo-negativo-WanuWNMM.mjs";
import { l as laliIcon, d as dillomIcon, a as airbagIcon, b as arjonaIcon, c as adelaIcon, t as tiniIcon, m as mariaIcon } from "./maria-icon-B1IvFogD.mjs";
import { $ as Headphones, Z as Zap, b as Trophy, a6 as Ticket, U as Users, Q as MapPin, q as ShoppingBag, A as ArrowRight, v as ChartColumn, m as MessageCircle, d as Sparkles, C as Crown, G as Gift, x as Plus } from "../_libs/lucide-react.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";

import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
const artists = [{
  name: "LALI",
  icon: laliIcon
}, {
  name: "Dillom",
  icon: dillomIcon
}, {
  name: "Airbag",
  icon: airbagIcon
}, {
  name: "Ricardo Arjona",
  icon: arjonaIcon
}, {
  name: "Adéla",
  icon: adelaIcon
}, {
  name: "TINI",
  icon: tiniIcon
}, {
  name: "María Becerra",
  icon: mariaIcon
}];
const steps = [{
  n: "01",
  title: "Elegí un drop",
  text: "Cada lanzamiento de un artista (un álbum, un single, un show) es un drop. Sumate a todos los que quieras."
}, {
  n: "02",
  title: "Jugá las misiones",
  text: "Trivias, juegos del día, frases secretas, escuchas en Spotify y desafíos en la calle. Cada una suma puntos."
}, {
  n: "03",
  title: "Subí en el ranking",
  text: "Cada drop tiene su propio ranking. A igual puntaje, gana quien llegó primero."
}, {
  n: "04",
  title: "Viví el lanzamiento",
  text: "Todo drop termina en una listening party o un show. Los fans de arriba del ranking ganan su entrada."
}];
const features = [{
  kicker: "Misiones y juegos",
  icon: Zap,
  title: "Un juego nuevo todos los días",
  text: "Cada drop trae su búsqueda del tesoro: pistas del álbum, afiches con QR en la calle y juegos que cambian cada día para que siempre haya algo para hacer.",
  bullets: ["Trivia diaria con preguntas que rotan", "Emoji-tema y frases secretas", "Escuchas verificadas con Spotify", "Rachas diarias que multiplican tu constancia"],
  img: "/landing/misiones.webp",
  alt: "Pantalla de misiones del drop de LALI en DROP"
}, {
  kicker: "Ranking",
  icon: Trophy,
  title: "Tu fanatismo, por fin, se ve",
  text: "Mirá dónde estás esta semana, en el ranking general del drop y entre tus amigos. Los canjes nunca te bajan de posición: lo que sumaste, queda.",
  bullets: ["Ranking semanal, general y de amigos", "Desempate justo: gana quien llegó primero", "Puntos por drop y puntos generales en tu perfil"],
  img: "/landing/ranking.webp",
  alt: "Ranking de Arjonistas en el drop de Ricardo Arjona"
}, {
  kicker: "Evento de lanzamiento",
  icon: Ticket,
  title: "El premio es estar ahí",
  text: "Cada drop cierra con un evento real que organizan el sello o el equipo del artista. En el Seco Tour de Ricardo Arjona, el top 10 gana meet & greet con dos entradas y del puesto 11 al 60, dos entradas.",
  bullets: ["Listening parties y shows en vivo", "Premios definidos al cierre del drop", "Participar es gratis: comprar no suma puntos"],
  img: "/landing/evento.webp",
  alt: "Drop del Seco Tour de Ricardo Arjona en el Movistar Arena"
}];
const extras = [{
  icon: Users,
  title: "Comunidad",
  text: "Compartí lo que encontraste, seguí a otros fans y sumate a grupos de cada fandom.",
  img: "/landing/comunidad.webp",
  alt: "Comunidad del drop de LALI"
}, {
  icon: MapPin,
  title: "Shows cerca tuyo",
  text: "Recitales reales a menos de 60 km, con links solo a ticketeras oficiales. Nada de reventa.",
  img: "/landing/shows.webp",
  alt: "Shows cerca tuyo en Buenos Aires"
}, {
  icon: ShoppingBag,
  title: "Merch oficial",
  text: "La tienda de cada artista, con productos exclusivos que se desbloquean según tu puesto.",
  img: "/landing/tienda.webp",
  alt: "Tienda de merch oficial de LALI"
}];
const plans = [{
  icon: Sparkles,
  name: "DROP Free",
  price: "Gratis",
  period: "",
  perks: ["Todos los drops", "Rankings y premios", "Comunidad y reseñas"]
}, {
  icon: Crown,
  name: "DROP+",
  price: "$2.999",
  period: "por mes",
  perks: ["Todo lo de Free", "Acceso anticipado y preventas", "Sin publicidad e insignia DROP+"],
  featured: true
}, {
  icon: Gift,
  name: "Mystery Box",
  price: "$24.990",
  period: "desde, por caja",
  perks: ["Merch, vinilos y coleccionables", "Armada según lo que escuchás", "Envío a todo el país"]
}];
const faqs = [{
  q: "¿Cuánto cuesta jugar?",
  a: "Nada. Participar de los drops, sumar puntos y ganar premios es gratis. Las compras y los planes pagos no suman puntos ni dan ventaja en el ranking."
}, {
  q: "¿Quién organiza los eventos?",
  a: "Los sellos discográficos y los equipos de cada artista. DROP no produce shows: conecta a los fans con el lanzamiento y define quién gana las entradas según el ranking."
}, {
  q: "¿Qué pasa si empato con otro fan?",
  a: "Queda arriba quien llegó primero a ese puntaje. Así premiamos a quien estuvo desde el principio."
}, {
  q: "¿Puedo probar sin crear una cuenta?",
  a: "Sí. En modo invitado podés jugar y recorrer todo. Tus puntos solo cuentan para el ranking cuando entrás con tu cuenta."
}, {
  q: "¿Necesito Spotify?",
  a: "No. Conectar Spotify sirve para validar las misiones de escucha, pero la mayoría de los juegos no lo necesitan."
}];
function Phone({
  src,
  alt,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt, width: 560, height: 1120, loading: "lazy", decoding: "async", className: `h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)] ${className}` });
}
function Cta({
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col gap-3 sm:flex-row ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", search: {
      mode: "login"
    }, className: "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 font-bold text-primary-foreground shadow-[0_10px_30px_-8px] shadow-primary/60 transition hover:brightness-110", children: [
      "Empezar gratis ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/invitado", className: "inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 px-7 font-semibold transition hover:bg-foreground/10", children: "Probar sin cuenta" })
  ] });
}
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen overflow-x-hidden bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-30 border-b border-foreground/10 bg-background/80 backdrop-blur-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#top", "aria-label": "DROP", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoNegativo, alt: "DROP", className: "h-7 w-auto" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#como-funciona", className: "hover:text-foreground", children: "Cómo funciona" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#juegos", className: "hover:text-foreground", children: "Juegos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#artistas", className: "hover:text-foreground", children: "Para artistas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#planes", className: "hover:text-foreground", children: "Planes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#preguntas", className: "hover:text-foreground", children: "Preguntas" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
        mode: "login"
      }, className: "rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition hover:bg-foreground/85", children: "Entrar" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full opacity-60 blur-[120px]", style: {
          background: "var(--gradient-drop)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-52 top-80 h-[420px] w-[420px] rounded-full bg-accent/40 blur-[120px]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.15fr_1fr] md:pb-24 md:pt-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Headphones, { className: "h-3.5 w-3.5" }),
            " Fans de la música · Argentina"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 text-[2.75rem] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl", children: [
            "La música se vive.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-clip-text text-transparent", style: {
              backgroundImage: "linear-gradient(100deg, oklch(0.62 0.18 355), oklch(0.64 0.21 40))"
            }, children: "Y también suma." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-xl text-lg text-muted-foreground", children: "DROP convierte cada lanzamiento de tus artistas en un juego. Completá misiones, subí en el ranking y ganá tu lugar en la listening party o el show de lanzamiento." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cta, { className: "mt-8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "Gratis. Entrás con Google en dos toques." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[420px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { src: "/landing/lali.webp", alt: "Drop del álbum de LALI en DROP", className: "absolute left-0 top-12 w-[58%] -rotate-[8deg] opacity-80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { src: "/landing/drops.webp", alt: "Pantalla de drops activos en DROP", className: "relative ml-auto w-[64%] rotate-3" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border-y border-foreground/10 bg-card/60 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground", children: "Drops de artistas como" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5", children: artists.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.icon, alt: "", loading: "lazy", className: "h-9 w-9 rounded-full object-cover ring-1 ring-foreground/15" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg font-bold", children: a.name })
      ] }, a.name)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "como-funciona", className: "mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold uppercase tracking-wider text-primary", children: "Cómo funciona" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl", children: "Cuatro pasos entre vos y la primera fila" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: steps.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "rounded-3xl border border-foreground/10 bg-card p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-clip-text font-display text-4xl font-extrabold text-transparent", style: {
          backgroundImage: "var(--gradient-drop)"
        }, children: s.n }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-xl font-bold", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: s.text })
      ] }, s.n)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "juegos", className: "scroll-mt-20 space-y-24 pb-24 md:space-y-32", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: i % 2 ? "md:order-2" : "", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "h-4 w-4" }),
          f.kicker
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-4xl font-extrabold leading-tight md:text-5xl", children: f.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-muted-foreground", children: f.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-3", children: f.bullets.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
        ] }, b)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative mx-auto w-full max-w-[300px] ${i % 2 ? "md:order-1" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-x-4 inset-y-16 rounded-full opacity-50 blur-[80px]", style: {
          background: "var(--gradient-drop)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { src: f.img, alt: f.alt, className: "relative" })
      ] })
    ] }, f.kicker)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-t border-foreground/10 bg-card/40 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl", children: "Y todo lo demás que te gusta de la música" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-3", children: extras.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "overflow-hidden rounded-3xl border border-foreground/10 bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 place-items-center rounded-full bg-primary/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(e.icon, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-xl font-bold", children: e.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: e.text })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72 overflow-hidden px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { src: e.img, alt: e.alt }) })
      ] }, e.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "artistas", className: "scroll-mt-20 px-5 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] p-8 md:p-14", style: {
      background: "var(--gradient-drop)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold uppercase tracking-wider text-white/80", children: "Para artistas y sellos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-4xl font-extrabold leading-tight text-white md:text-5xl", children: "Tu lanzamiento, convertido en comunidad" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-white/85", children: "Ustedes ponen el evento. DROP pone el juego que mantiene a los fans activos desde el anuncio hasta el día del lanzamiento, y les dice quiénes son sus fans más fieles." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "mailto:?subject=Quiero%20hacer%20un%20drop", className: "mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-bold text-[#540A31] transition hover:bg-white/90", children: [
          "Armemos un drop ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: [{
        icon: Zap,
        t: "Semanas de conversación alrededor de cada lanzamiento"
      }, {
        icon: ChartColumn,
        t: "Panel con datos reales: participación, escuchas y fans más activos"
      }, {
        icon: Ticket,
        t: "Entradas que llegan a quien más se lo ganó"
      }, {
        icon: MessageCircle,
        t: "Misiones a medida: QR en la calle, frases secretas, preguntas del universo del disco"
      }].map(({
        icon: Icon,
        t
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 rounded-2xl bg-black/20 p-4 text-white backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "mt-0.5 h-5 w-5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: t })
      ] }, t)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "planes", className: "mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:pb-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold uppercase tracking-wider text-primary", children: "Planes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-4xl font-extrabold leading-tight md:text-5xl", children: "Jugar es gratis. Siempre." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-lg text-muted-foreground", children: "Si querés más, hay planes para llegar antes a cada lanzamiento o recibir tus artistas en casa. Ninguno suma puntos." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-5 md:grid-cols-3", children: plans.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative rounded-3xl border p-7 ${p.featured ? "border-primary bg-primary/10" : "border-foreground/10 bg-card"}`, children: [
        p.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground", children: "Recomendado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(p.icon, { className: "h-6 w-6 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-xl font-bold", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-4xl font-extrabold", children: p.price }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: p.period })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-2 text-sm", children: p.perks.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "✓" }),
          x
        ] }, x)) })
      ] }, p.name)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "preguntas", className: "mx-auto max-w-3xl scroll-mt-20 px-5 pb-20 md:pb-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl font-extrabold leading-tight md:text-5xl", children: "Preguntas frecuentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 divide-y divide-foreground/10 border-y border-foreground/10", children: faqs.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "group py-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold", children: [
          f.q,
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5 shrink-0 text-primary transition group-open:rotate-45" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 leading-relaxed text-muted-foreground", children: f.a })
      ] }, f.q)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-t border-foreground/10 px-5 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]", style: {
        background: "var(--gradient-drop)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl font-extrabold leading-tight md:text-6xl", children: "El próximo drop ya empezó" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: "Sumate hoy y empezá a juntar puntos antes que el resto." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cta, { className: "mt-8 justify-center" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-foreground/10 px-5 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-sm text-muted-foreground md:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoNegativo, alt: "DROP", className: "h-6 w-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/terminos", className: "hover:text-foreground", children: "Términos y condiciones" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/privacidad", className: "hover:text-foreground", children: "Política de privacidad" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground", children: "Abrir la app" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " DROP"
      ] })
    ] }) })
  ] });
}
export {
  Landing as component
};
