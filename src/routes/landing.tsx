import { createFileRoute, Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight, BarChart3, Crown, Gift, Headphones, MapPin, MessageCircle, Plus, ShoppingBag,
  Sparkles, Ticket, Trophy, Users, Zap,
} from "lucide-react";
import logoNegativo from "@/assets/drop-logo-negativo.webp";
import laliIcon from "@/assets/lali-icon.webp";
import dillomIcon from "@/assets/lnv-icon.webp";
import airbagIcon from "@/assets/airbag-icon.webp";
import arjonaIcon from "@/assets/arjona-icon.webp";
import adelaIcon from "@/assets/adela-icon.webp";
import tiniIcon from "@/assets/tini-icon.webp";
import mariaIcon from "@/assets/maria-icon.webp";

// Landing pública de DROP: explica qué es, cómo se juega y qué gana cada parte.
// Las capturas de /public/landing salen de la app real (mockups del 18 de noviembre).
const TITLE = "DROP · Jugá los lanzamientos de tus artistas";
const DESCRIPTION = "Completá misiones, subí en el ranking y ganá entradas para el evento de lanzamiento. Gratis, para fans de la música en Argentina.";

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/landing/drops.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const artists = [
  { name: "LALI", icon: laliIcon },
  { name: "Dillom", icon: dillomIcon },
  { name: "Airbag", icon: airbagIcon },
  { name: "Ricardo Arjona", icon: arjonaIcon },
  { name: "Adéla", icon: adelaIcon },
  { name: "TINI", icon: tiniIcon },
  { name: "María Becerra", icon: mariaIcon },
];

const steps: { n: string; title: string; text: string }[] = [
  { n: "01", title: "Elegí un drop", text: "Cada lanzamiento de un artista (un álbum, un single, un show) es un drop. Sumate a todos los que quieras." },
  { n: "02", title: "Jugá las misiones", text: "Trivias, juegos del día, frases secretas, escuchas en Spotify y desafíos en la calle. Cada una suma puntos." },
  { n: "03", title: "Subí en el ranking", text: "Cada drop tiene su propio ranking. A igual puntaje, gana quien llegó primero." },
  { n: "04", title: "Viví el lanzamiento", text: "Todo drop termina en una listening party o un show. Los fans de arriba del ranking ganan su entrada." },
];

type Feature = { kicker: string; title: string; text: string; bullets: string[]; img: string; alt: string; icon: LucideIcon };
const features: Feature[] = [
  {
    kicker: "Misiones y juegos", icon: Zap,
    title: "Un juego nuevo todos los días",
    text: "Cada drop trae su búsqueda del tesoro: pistas del álbum, afiches con QR en la calle y juegos que cambian cada día para que siempre haya algo para hacer.",
    bullets: ["Trivia diaria con preguntas que rotan", "Emoji-tema y frases secretas", "Escuchas verificadas con Spotify", "Rachas diarias que multiplican tu constancia"],
    img: "/landing/misiones.webp", alt: "Pantalla de misiones del drop de LALI en DROP",
  },
  {
    kicker: "Ranking", icon: Trophy,
    title: "Tu fanatismo, por fin, se ve",
    text: "Mirá dónde estás esta semana, en el ranking general del drop y entre tus amigos. Los canjes nunca te bajan de posición: lo que sumaste, queda.",
    bullets: ["Ranking semanal, general y de amigos", "Desempate justo: gana quien llegó primero", "Puntos por drop y puntos generales en tu perfil"],
    img: "/landing/ranking.webp", alt: "Ranking de Arjonistas en el drop de Ricardo Arjona",
  },
  {
    kicker: "Evento de lanzamiento", icon: Ticket,
    title: "El premio es estar ahí",
    text: "Cada drop cierra con un evento real que organizan el sello o el equipo del artista. En el Seco Tour de Ricardo Arjona, el top 10 gana meet & greet con dos entradas y del puesto 11 al 60, dos entradas.",
    bullets: ["Listening parties y shows en vivo", "Premios definidos al cierre del drop", "Participar es gratis: comprar no suma puntos"],
    img: "/landing/evento.webp", alt: "Drop del Seco Tour de Ricardo Arjona en el Movistar Arena",
  },
];

const extras: { icon: LucideIcon; title: string; text: string; img: string; alt: string }[] = [
  { icon: Users, title: "Comunidad", text: "Compartí lo que encontraste, seguí a otros fans y sumate a grupos de cada fandom.", img: "/landing/comunidad.webp", alt: "Comunidad del drop de LALI" },
  { icon: MapPin, title: "Shows cerca tuyo", text: "Recitales reales a menos de 60 km, con links solo a ticketeras oficiales. Nada de reventa.", img: "/landing/shows.webp", alt: "Shows cerca tuyo en Buenos Aires" },
  { icon: ShoppingBag, title: "Merch oficial", text: "La tienda de cada artista, con productos exclusivos que se desbloquean según tu puesto.", img: "/landing/tienda.webp", alt: "Tienda de merch oficial de LALI" },
];

const plans = [
  { icon: Sparkles, name: "DROP Free", price: "Gratis", period: "", perks: ["Todos los drops", "Rankings y premios", "Comunidad y reseñas"] },
  { icon: Crown, name: "DROP+", price: "$2.999", period: "por mes", perks: ["Todo lo de Free", "Acceso anticipado y preventas", "Sin publicidad e insignia DROP+"], featured: true },
  { icon: Gift, name: "Mystery Box", price: "$24.990", period: "desde, por caja", perks: ["Merch, vinilos y coleccionables", "Armada según lo que escuchás", "Envío a todo el país"] },
];

const faqs = [
  { q: "¿Cuánto cuesta jugar?", a: "Nada. Participar de los drops, sumar puntos y ganar premios es gratis. Las compras y los planes pagos no suman puntos ni dan ventaja en el ranking." },
  { q: "¿Quién organiza los eventos?", a: "Los sellos discográficos y los equipos de cada artista. DROP no produce shows: conecta a los fans con el lanzamiento y define quién gana las entradas según el ranking." },
  { q: "¿Qué pasa si empato con otro fan?", a: "Queda arriba quien llegó primero a ese puntaje. Así premiamos a quien estuvo desde el principio." },
  { q: "¿Puedo probar sin crear una cuenta?", a: "Sí. En modo invitado podés jugar y recorrer todo. Tus puntos solo cuentan para el ranking cuando entrás con tu cuenta." },
  { q: "¿Necesito Spotify?", a: "No. Conectar Spotify sirve para validar las misiones de escucha, pero la mayoría de los juegos no lo necesitan." },
];

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} width={560} height={1120} loading="lazy" decoding="async"
    className={`h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)] ${className}`} />;
}

function Cta({ className = "" }: { className?: string }) {
  return <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
    <Link to="/auth" search={{ mode: "login" }}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 font-bold text-primary-foreground shadow-[0_10px_30px_-8px] shadow-primary/60 transition hover:brightness-110">
      Empezar gratis <ArrowRight className="h-4 w-4" />
    </Link>
    <Link to="/invitado"
      className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 px-7 font-semibold transition hover:bg-foreground/10">
      Probar sin cuenta
    </Link>
  </div>;
}

function Landing() {
  return <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
    {/* Barra superior */}
    <header className="sticky top-0 z-30 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" aria-label="DROP"><img src={logoNegativo} alt="DROP" className="h-7 w-auto" /></a>
        <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#como-funciona" className="hover:text-foreground">Cómo funciona</a>
          <a href="#juegos" className="hover:text-foreground">Juegos</a>
          <a href="#artistas" className="hover:text-foreground">Para artistas</a>
          <a href="#planes" className="hover:text-foreground">Planes</a>
          <a href="#preguntas" className="hover:text-foreground">Preguntas</a>
        </div>
        <Link to="/auth" search={{ mode: "login" }} className="rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition hover:bg-foreground/85">
          Entrar
        </Link>
      </nav>
    </header>

    {/* Hero */}
    <section id="top" className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full opacity-60 blur-[120px]" style={{ background: "var(--gradient-drop)" }} />
        <div className="absolute -left-52 top-80 h-[420px] w-[420px] rounded-full bg-accent/40 blur-[120px]" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.15fr_1fr] md:pb-24 md:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <Headphones className="h-3.5 w-3.5" /> Fans de la música · Argentina
          </p>
          <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            La música se vive.<br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(100deg, oklch(0.62 0.18 355), oklch(0.64 0.21 40))" }}>Y también suma.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            DROP convierte cada lanzamiento de tus artistas en un juego. Completá misiones, subí en el ranking y ganá tu lugar en la listening party o el show de lanzamiento.
          </p>
          <Cta className="mt-8" />
          <p className="mt-4 text-sm text-muted-foreground">Gratis. Entrás con Google en dos toques.</p>
        </div>
        <div className="relative mx-auto w-full max-w-[420px]">
          <Phone src="/landing/lali.webp" alt="Drop del álbum de LALI en DROP" className="absolute left-0 top-12 w-[58%] -rotate-[8deg] opacity-80" />
          <Phone src="/landing/drops.webp" alt="Pantalla de drops activos en DROP" className="relative ml-auto w-[64%] rotate-3" />
        </div>
      </div>
    </section>

    {/* Artistas */}
    <section className="border-y border-foreground/10 bg-card/60 py-6">
      <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Drops de artistas como</p>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5">
        {artists.map((a) => <div key={a.name} className="flex items-center gap-2.5">
          <img src={a.icon} alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover ring-1 ring-foreground/15" />
          <span className="font-display text-lg font-bold">{a.name}</span>
        </div>)}
      </div>
    </section>

    {/* Cómo funciona */}
    <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28">
      <p className="text-sm font-bold uppercase tracking-wider text-primary">Cómo funciona</p>
      <h2 className="mt-2 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">Cuatro pasos entre vos y la primera fila</h2>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => <li key={s.n} className="rounded-3xl border border-foreground/10 bg-card p-6">
          <span className="bg-clip-text font-display text-4xl font-extrabold text-transparent" style={{ backgroundImage: "var(--gradient-drop)" }}>{s.n}</span>
          <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
        </li>)}
      </ol>
    </section>

    {/* Funcionalidades */}
    <section id="juegos" className="scroll-mt-20 space-y-24 pb-24 md:space-y-32">
      {features.map((f, i) => <div key={f.kicker} className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
        <div className={i % 2 ? "md:order-2" : ""}>
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary"><f.icon className="h-4 w-4" />{f.kicker}</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">{f.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{f.text}</p>
          <ul className="mt-6 space-y-3">
            {f.bullets.map((b) => <li key={b} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span>{b}</span>
            </li>)}
          </ul>
        </div>
        <div className={`relative mx-auto w-full max-w-[300px] ${i % 2 ? "md:order-1" : ""}`}>
          <div aria-hidden className="absolute inset-x-4 inset-y-16 rounded-full opacity-50 blur-[80px]" style={{ background: "var(--gradient-drop)" }} />
          <Phone src={f.img} alt={f.alt} className="relative" />
        </div>
      </div>)}
    </section>

    {/* Más en la app */}
    <section className="border-t border-foreground/10 bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">Y todo lo demás que te gusta de la música</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {extras.map((e) => <article key={e.title} className="overflow-hidden rounded-3xl border border-foreground/10 bg-card">
            <div className="p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/15"><e.icon className="h-5 w-5 text-primary" /></span>
              <h3 className="mt-4 text-xl font-bold">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.text}</p>
            </div>
            <div className="h-72 overflow-hidden px-10">
              <Phone src={e.img} alt={e.alt} />
            </div>
          </article>)}
        </div>
      </div>
    </section>

    {/* Para artistas y sellos */}
    <section id="artistas" className="scroll-mt-20 px-5 py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] p-8 md:p-14" style={{ background: "var(--gradient-drop)" }}>
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white/80">Para artistas y sellos</p>
            <h2 className="mt-2 text-4xl font-extrabold leading-tight text-white md:text-5xl">Tu lanzamiento, convertido en comunidad</h2>
            <p className="mt-5 text-lg text-white/85">
              Ustedes ponen el evento. DROP pone el juego que mantiene a los fans activos desde el anuncio hasta el día del lanzamiento, y les dice quiénes son sus fans más fieles.
            </p>
            <a href="mailto:?subject=Quiero%20hacer%20un%20drop" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-bold text-[#540A31] transition hover:bg-white/90">
              Armemos un drop <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <ul className="space-y-4">
            {[
              { icon: Zap, t: "Semanas de conversación alrededor de cada lanzamiento" },
              { icon: BarChart3, t: "Panel con datos reales: participación, escuchas y fans más activos" },
              { icon: Ticket, t: "Entradas que llegan a quien más se lo ganó" },
              { icon: MessageCircle, t: "Misiones a medida: QR en la calle, frases secretas, preguntas del universo del disco" },
            ].map(({ icon: Icon, t }) => <li key={t} className="flex items-start gap-3 rounded-2xl bg-black/20 p-4 text-white backdrop-blur">
              <Icon className="mt-0.5 h-5 w-5 shrink-0" /><span className="font-medium">{t}</span>
            </li>)}
          </ul>
        </div>
      </div>
    </section>

    {/* Planes */}
    <section id="planes" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:pb-28">
      <p className="text-sm font-bold uppercase tracking-wider text-primary">Planes</p>
      <h2 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">Jugar es gratis. Siempre.</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Si querés más, hay planes para llegar antes a cada lanzamiento o recibir tus artistas en casa. Ninguno suma puntos.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {plans.map((p) => <div key={p.name} className={`relative rounded-3xl border p-7 ${p.featured ? "border-primary bg-primary/10" : "border-foreground/10 bg-card"}`}>
          {p.featured && <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Recomendado</span>}
          <p.icon className="h-6 w-6 text-primary" />
          <h3 className="mt-4 text-xl font-bold">{p.name}</h3>
          <p className="mt-3"><span className="font-display text-4xl font-extrabold">{p.price}</span> <span className="text-sm text-muted-foreground">{p.period}</span></p>
          <ul className="mt-6 space-y-2 text-sm">
            {p.perks.map((x) => <li key={x} className="flex gap-2"><span className="text-primary">✓</span>{x}</li>)}
          </ul>
        </div>)}
      </div>
    </section>

    {/* Preguntas */}
    <section id="preguntas" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-20 md:pb-28">
      <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Preguntas frecuentes</h2>
      <div className="mt-10 divide-y divide-foreground/10 border-y border-foreground/10">
        {faqs.map((f) => <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
            {f.q}<Plus className="h-5 w-5 shrink-0 text-primary transition group-open:rotate-45" />
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
        </details>)}
      </div>
    </section>

    {/* Cierre */}
    <section className="relative overflow-hidden border-t border-foreground/10 px-5 py-24 text-center">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]" style={{ background: "var(--gradient-drop)" }} />
      <div className="relative mx-auto max-w-2xl">
        <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">El próximo drop ya empezó</h2>
        <p className="mt-4 text-lg text-muted-foreground">Sumate hoy y empezá a juntar puntos antes que el resto.</p>
        <Cta className="mt-8 justify-center" />
      </div>
    </section>

    <footer className="border-t border-foreground/10 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-sm text-muted-foreground md:flex-row">
        <img src={logoNegativo} alt="DROP" className="h-6 w-auto" />
        <div className="flex flex-wrap justify-center gap-6">
          <a href="/terminos" className="hover:text-foreground">Términos y condiciones</a>
          <a href="/privacidad" className="hover:text-foreground">Política de privacidad</a>
          <Link to="/" className="hover:text-foreground">Abrir la app</Link>
        </div>
        <p>© {new Date().getFullYear()} DROP</p>
      </div>
    </footer>
  </div>;
}
