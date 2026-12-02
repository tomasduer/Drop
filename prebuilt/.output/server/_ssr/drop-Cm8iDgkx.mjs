import { p as performance } from "../_libs/unenv.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { M as MobileShell, D as DropLogo, t as timeAgo, F as FanSearch, a as FollowButton, C as CommentsDrawer, b as FanDrawer, c as Drawer, d as DrawerContent, e as DrawerHeader, f as DrawerTitle, g as DrawerDescription, s as sb } from "./MobileShell-CUuALsAa.mjs";
import { R as Route$b, D as DropNav, u as useMusicPlayer } from "./router-B7h1fPst.mjs";
import { L as ListenButtons } from "./ListenButtons-CeJ9S7Cf.mjs";
import { u as useDropAuth, a as useServerFn, g as getRanking, f as followFan, m as missionAction } from "./AuthProvider-FlSJdSRc.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { B as Button } from "./button-7eE821oP.mjs";
import { r as resolveLayout, N as NEEDS_OPEN } from "./drop-layout-ZVPrsuPH.mjs";
import { c as useCurrentDrop, b as useDropContent, h as hasCustomTheme, t as themeCss, l as laliCover, d as adelaGlitter, e as arjonaCover, f as useCurrentDropId, g as eventCrowd, S as STATUS_LABEL } from "./drops-W-1Rzc30.mjs";
import { s as searchCatalog, g as getCatalogArtist, a as getCatalogAlbum } from "./music.functions-cN36KNPR.mjs";
import { A as ArtistLine } from "./ArtistLine-BBEe6hfr.mjs";
import { a as artistSlug } from "./merch-YaTn1SEj.mjs";
import { f as findAlbum, i as isAlbumSaved, a as isSpotifyConnected, c as canSaveToLibrary, b as connectSpotify, s as saveAlbum, d as disconnectSpotify, r as recentPlays } from "./spotify-DWadGKCI.mjs";
import { P as PHOTOS, a as avatarFor } from "./fan-avatars-_RI7rXqd.mjs";
import { s as supabase } from "./client-B2itNBhI.mjs";
import "../_libs/vaul.mjs";

import { t as ArrowLeft, X, v as ChartColumn, s as UserRound, $ as Headphones, a0 as Puzzle, Y as Music, Q as MapPin, a1 as Camera, d as Sparkles, L as LoaderCircle, j as Send, b as Trophy, n as Heart, m as MessageCircle, i as Trash2, W as Share2, a2 as Medal, G as Gift, a3 as Lock, q as ShoppingBag, T as Target, A as ArrowRight, l as BellRing, B as Bell, a4 as Clock, U as Users, C as Crown, h as UserPlus, a5 as CalendarDays, P as Pause, a as Play, e as Check, a6 as Ticket, a7 as ShieldCheck, a8 as Calendar, a9 as PhoneCall, aa as Phone, ab as PhoneOff, y as ArrowUp, z as ArrowDown, ac as ScanLine } from "../_libs/lucide-react.mjs";



import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "./drop-logo-negativo-WanuWNMM.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/tslib.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tailwind-merge.mjs";
import "./server-CNzg8g9m.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "./auth-middleware-DVt0MnLv.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
import "./maria-icon-B1IvFogD.mjs";
function TopBar({
  title,
  dashboardOpen,
  onToggleDashboard,
  onOpenProfile,
  back,
  avatar
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between bg-background/70 px-5 pb-3 pt-5 backdrop-blur-xl", children: [
    back ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/explorar", "aria-label": `Volver a ${back}`, className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }) }),
      avatar && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: avatar, alt: "", className: "h-9 w-9 shrink-0 rounded-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-primary", children: "Drop" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-black leading-tight", children: title })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DropLogo, { className: "h-12 w-28 shrink-0 object-contain" }),
      title && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-sm font-medium text-muted-foreground", children: [
        "/ ",
        title
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      onToggleDashboard && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onToggleDashboard,
          className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors active:bg-muted",
          "aria-label": "Dashboard sello",
          children: dashboardOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" })
        }
      ),
      onOpenProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onOpenProfile,
          className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors active:bg-muted",
          "aria-label": "Abrir mi perfil",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { className: "h-4 w-4" })
        }
      )
    ] })
  ] }) });
}
const FORMAT_INFO = {
  emoji: { name: "Emoji-tema", short: "Emojis", icon: "🤔", prompt: "¿Qué tema o disco es?", desc: "Adiviná la canción o el disco por los emojis" },
  vf: { name: "Verdadero o falso", short: "V o F", icon: "⚡", prompt: "¿Verdadero o falso?", desc: "Respuestas rápidas sobre el artista: ¿es verdad o no?" },
  titulo: { name: "Completá el título", short: "Títulos", icon: "✍️", prompt: "Completá el título", desc: "Elegí la palabra que falta en el nombre del tema" }
};
const DAILY_ROTATION = {
  "lali-del-dia": ["emoji", "vf", "titulo"],
  "airbag-del-dia": ["emoji", "vf", "titulo"],
  "lnv-del-dia": ["emoji", "vf"],
  "arjona-del-dia": ["emoji", "vf", "titulo"]
};
const BA_DAY$1 = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });
function dayNumber(offset = 0) {
  const key = BA_DAY$1.format(new Date(Date.now() + offset * 864e5));
  return Math.round((Date.parse(`${key}T00:00:00Z`) - Date.parse("2026-01-01T00:00:00Z")) / 864e5);
}
function formatOfDay(missionId, offset = 0) {
  const r = DAILY_ROTATION[missionId];
  if (!r) return void 0;
  return r[(dayNumber(offset) % r.length + r.length) % r.length];
}
const isDailyRotation = (missionId) => missionId in DAILY_ROTATION;
const ORDER_GAMES = {
  "lali-order": { tag: "Rompecabezas", prompt: "Ordená los fragmentos", desc: "4 fragmentos de un track inédito", items: { 1: "Fragmento 1", 2: "Fragmento 2", 3: "Fragmento 3", 4: "Fragmento 4" }, start: [2, 4, 1, 3] },
  "lali-cronologia": {
    tag: "Línea de tiempo",
    prompt: "Del más viejo al más nuevo",
    desc: "Ordená los discos de LALI del primero al último",
    items: { 1: "LIBRA", 2: "A Bailar", 3: "No vayas a atender cuando el demonio llama", 4: "BRAVA", 5: "LALI", 6: "Soy" },
    start: [1, 2, 3, 4, 5, 6]
  },
  "airbag-tracklist": {
    tag: "Tracklist",
    prompt: "Del tema 1 al último",
    desc: "Ordená los 7 temas como aparecen en el disco",
    items: { 1: "Corazón lunático", 2: "Verte de cerca", 3: "No confíes en tu suerte", 4: "Anarquía en Buenos Aires", 5: "Extrañas intenciones", 6: "Nunca lo olvides", 7: "Por eso nadie recordará tu nombre" },
    start: [1, 2, 3, 4, 5, 6, 7]
  },
  "arjona-cronologia": {
    tag: "Línea de tiempo",
    prompt: "Del más viejo al más nuevo",
    desc: "Ordená cinco discos de Arjona por año",
    items: { 1: "Circo Soledad", 2: "Historias", 3: "Seco", 4: "Adentro", 5: "Galería Caribe" },
    start: [1, 2, 3, 4, 5]
  }
};
function Countdown({ to, label = "Abre en" }) {
  const target = new Date(to).getTime();
  const [now, setNow] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, target - (now ?? target));
  const parts = [
    { v: Math.floor(left / 864e5), l: "días" },
    { v: Math.floor(left / 36e5) % 24, l: "horas" },
    { v: Math.floor(left / 6e4) % 60, l: "minutos" },
    { v: Math.floor(left / 1e3) % 60, l: "segundos" }
  ];
  const tz = "America/Argentina/Buenos_Aires";
  const raw = new Date(target).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: tz });
  const date = raw.charAt(0).toUpperCase() + raw.slice(1);
  const time = new Date(target).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-primary", children: now !== null && left === 0 ? "¡Ya abrió!" : label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-4 gap-2", role: "timer", "aria-live": "off", children: parts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-background/60 px-1 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-black tabular-nums leading-none", children: now === null ? "--" : String(p.v).padStart(2, "0") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground", children: p.l })
    ] }, p.l)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground", children: [
      date,
      " · ",
      time,
      " h (hora argentina)"
    ] })
  ] });
}
function StatusBadge({ drop, className = "" }) {
  const active = drop.status === "active";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wider ${active ? "bg-primary text-primary-foreground" : "bg-background/80 text-foreground"} ${className}`, children: drop.status === "archived" ? "📼 Archivo" : STATUS_LABEL[drop.status] });
}
const faded = (drop) => drop.status === "archived" ? "grayscale-[60%]" : "";
function DropHero({ drop, style }) {
  if (style === "vinilo") return /* @__PURE__ */ jsxRuntimeExports.jsx(VinylHero, { drop });
  if (style === "ticket") return /* @__PURE__ */ jsxRuntimeExports.jsx(TicketHero, { drop });
  if (style === "single") return /* @__PURE__ */ jsxRuntimeExports.jsx(SingleHero, { drop });
  if (style === "revista") return /* @__PURE__ */ jsxRuntimeExports.jsx(MagazineHero, { drop });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CinematicHero, { drop });
}
function CinematicHero({ drop }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative -mx-5 -mt-2 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: drop.artist, className: `h-72 w-full object-cover ${faded(drop)}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-5 bottom-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { drop }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black leading-tight", children: drop.title }),
      drop.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: drop.tagline })
    ] })
  ] });
}
function VinylHero({ drop }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative -mx-5 -mt-2 overflow-hidden px-5 pb-5 pt-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: "", "aria-hidden": true, className: `absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl ${faded(drop)}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-fit pr-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "absolute right-0 top-1/2 h-44 w-44 -translate-y-1/2 animate-[spin_9s_linear_infinite] rounded-full shadow-xl motion-reduce:animate-none",
          style: { background: "repeating-radial-gradient(circle, #111 0 2px, #1d1d1d 2px 4px)" },
          "aria-hidden": true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: drop.album, alt: "", className: "absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-2 ring-black" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.album, alt: `Tapa de ${drop.title}`, className: `relative h-48 w-48 rounded-md object-cover shadow-2xl ${faded(drop)}` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { drop }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black leading-tight", children: drop.title }),
      drop.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: drop.tagline })
    ] })
  ] });
}
function TicketHero({ drop }) {
  const dates = drop.showDates?.dates ?? [];
  const where = drop.showDates?.label ?? drop.dates;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-3xl border border-border bg-card shadow-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: drop.artist, className: `h-52 w-full object-cover ${faded(drop)}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { drop, className: "absolute left-4 top-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-4 top-4 rounded-md border border-white/60 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.25em] text-white", children: "Admit one" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black leading-tight", children: drop.title }),
      drop.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: drop.tagline })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "-ml-3 h-6 w-6 rounded-full border border-border bg-background" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 border-t-2 border-dashed border-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "-mr-3 h-6 w-6 rounded-full border border-border bg-background" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-1 text-xs", children: [
        where && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 font-bold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: where })
        ] }),
        dates.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
          dates.length,
          " funciones · ",
          dates[0],
          " a ",
          dates[dates.length - 1]
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 items-stretch gap-[2px]", "aria-hidden": true, children: Array.from({ length: 18 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-foreground", style: { width: i * 7 % 3 === 0 ? 3 : 1 } }, i)) })
    ] })
  ] }) });
}
function SingleHero({ drop }) {
  const player = useMusicPlayer();
  const search = useServerFn(searchCatalog);
  const [trackId, setTrackId] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [failed, setFailed] = reactExports.useState(false);
  const isCurrent = trackId !== null && player.current?.id === trackId;
  const playing = isCurrent && player.playing;
  async function play() {
    if (isCurrent) {
      player.toggle();
      return;
    }
    setLoading(true);
    setFailed(false);
    try {
      const r = await search({ data: { q: `${drop.artist} ${drop.spotifyAlbum ?? drop.title}`.slice(0, 80) } });
      const t = r.tracks[0];
      if (t) {
        setTrackId(t.id);
        player.play(t);
      } else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative -mx-5 -mt-2 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.album, alt: `Tapa de ${drop.title}`, className: `aspect-square w-full object-cover ${faded(drop)}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { drop, className: "absolute left-5 top-4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-5 bottom-4 flex items-end gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-black leading-none", children: drop.title }),
        drop.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: drop.tagline }),
        failed && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "La vista previa no está disponible ahora." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => void play(),
          "aria-label": playing ? "Pausar" : "Escuchar el single",
          className: "grid h-16 w-16 shrink-0 place-items-center rounded-full text-primary-foreground shadow-xl",
          style: { backgroundImage: "var(--gradient-drop)" },
          children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin" }) : playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-7 w-7" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "ml-1 h-7 w-7" })
        }
      )
    ] }),
    playing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-5 top-14 flex h-6 items-end gap-1", "aria-hidden": true, children: Array.from({ length: 24 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 flex-1 origin-bottom animate-pulse rounded-full bg-white/80", style: { height: `${30 + i * 37 % 70}%`, animationDelay: `${i % 6 * 120}ms` } }, i)) })
  ] });
}
function MagazineHero({ drop }) {
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-y-2 border-foreground py-1 text-[10px] font-black uppercase tracking-[0.2em]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "DROP · Novedades" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-muted-foreground", children: today })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { drop }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: drop.artist })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 text-4xl font-black leading-[0.95]", children: drop.title }),
    drop.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 border-l-4 border-primary pl-3 text-base font-bold leading-snug", children: drop.tagline }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "mt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: drop.artist, className: `aspect-[4/3] w-full rounded-xl object-cover ${faded(drop)}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-1 text-[11px] text-muted-foreground", children: [
        drop.artist,
        drop.dates ? ` · ${drop.dates}` : ""
      ] })
    ] })
  ] });
}
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const readLocal$1 = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const writeLocal$1 = (key, v) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
  }
};
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const tracklistCache = /* @__PURE__ */ new Map();
const setlistCache = /* @__PURE__ */ new Map();
function useCatalogList(cache, key, load) {
  const [tracks, setTracks] = reactExports.useState(() => cache.get(key) ?? null);
  const [failed, setFailed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (cache.has(key)) {
      setTracks(cache.get(key));
      return;
    }
    let alive = true;
    setTracks(null);
    setFailed(false);
    load().then((t) => {
      cache.set(key, t);
      if (alive) setTracks(t);
    }).catch(() => {
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [key]);
  return { tracks, failed };
}
function PlayButton({ track, queue }) {
  const player = useMusicPlayer();
  const isCurrent = player.current?.id === track.id;
  const playing = isCurrent && player.playing;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      disabled: !track.preview,
      onClick: () => isCurrent ? player.toggle() : player.play(track, queue),
      "aria-label": playing ? "Pausar" : `Escuchar ${track.title}`,
      className: "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-40",
      children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "ml-0.5 h-3.5 w-3.5" })
    }
  );
}
function TracklistBlock({ drop, pct }) {
  const search = useServerFn(searchCatalog);
  const getAlbum = useServerFn(getCatalogAlbum);
  const { tracks, failed } = useCatalogList(tracklistCache, drop.id, async () => {
    const name = drop.spotifyAlbum ?? drop.title;
    const r = await search({ data: { q: `${drop.artist} ${name}`.slice(0, 80) } });
    const album = r.albums.find((a) => norm(a.title) === norm(name)) ?? r.albums.find((a) => norm(a.artist) === norm(drop.artist)) ?? r.albums[0];
    if (!album) return [];
    return (await getAlbum({ data: { id: album.id } })).trackList;
  });
  if (failed || tracks && tracks.length === 0) return null;
  const total = tracks?.length ?? 0;
  const open = drop.status === "archived" ? total : Math.max(1, Math.min(total, Math.ceil(total * pct / 100)));
  const playable = (tracks ?? []).slice(0, open);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Tracklist" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: drop.status === "archived" ? "El disco completo, para volver a escucharlo." : "Cada misión que completás libera más canciones." })
      ] }),
      tracks && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-black tabular-nums text-primary", children: [
        open,
        "/",
        total
      ] })
    ] }),
    !tracks ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-24 place-items-center rounded-2xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-muted-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card", children: tracks.map((t, i) => {
      const locked = i >= open;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 px-3 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 shrink-0 text-right text-xs font-bold tabular-nums text-muted-foreground", children: i + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `min-w-0 flex-1 truncate text-sm font-bold ${locked ? "select-none blur-[5px]" : ""}`, "aria-hidden": locked, children: t.title }),
        locked ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Canción bloqueada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5" }) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tabular-nums text-muted-foreground", children: t.duration ? mmss(t.duration) : "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlayButton, { track: t, queue: playable })
        ] })
      ] }, t.id);
    }) })
  ] });
}
function ShowDatesBlock({ drop }) {
  const key = `drop-mi-fecha-${drop.id}`;
  const [mine, setMine] = reactExports.useState(() => readLocal$1(key, null));
  if (!drop.showDates?.dates.length) return null;
  const pick = (d) => {
    const next = mine === d ? null : d;
    setMine(next);
    writeLocal$1(key, next);
    if (next) toast.success(`Listo: vas el ${next}`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Fechas" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 text-sm text-muted-foreground", children: [
      drop.showDates.dates.length,
      " funciones · ",
      drop.showDates.label,
      ". Tocá la tuya."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: drop.showDates.dates.map((d) => {
      const [day, num] = d.split(" ");
      const on = mine === d;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => pick(d),
          "aria-pressed": on,
          className: `rounded-xl border px-1 py-2 text-center transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] font-bold uppercase opacity-70", children: day }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-black tabular-nums", children: num ?? d })
          ]
        },
        d
      );
    }) }),
    mine && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 text-sm font-bold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "h-4 w-4 text-primary" }),
      "Tu fecha: ",
      mine
    ] })
  ] });
}
function seededVotes(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return 140 + (h >>> 0) % 2300;
}
function SetlistBlock({ drop }) {
  const search = useServerFn(searchCatalog);
  const getArtist = useServerFn(getCatalogArtist);
  const key = `drop-setlist-${drop.id}`;
  const [votes, setVotes] = reactExports.useState(() => readLocal$1(key, []));
  const { tracks, failed } = useCatalogList(setlistCache, drop.id, async () => {
    const r = await search({ data: { q: drop.artist.slice(0, 80) } });
    const artist = r.artists.find((a) => norm(a.name) === norm(drop.artist)) ?? r.artists[0];
    if (!artist) return [];
    return (await getArtist({ data: { id: artist.id } })).top.slice(0, 8);
  });
  if (failed || tracks && tracks.length === 0) return null;
  const toggle = (id) => {
    const next = votes.includes(id) ? votes.filter((v) => v !== id) : votes.length >= 3 ? null : [...votes, id];
    if (!next) {
      toast("Ya elegiste 3 canciones. Sacá una para votar otra.");
      return;
    }
    setVotes(next);
    writeLocal$1(key, next);
  };
  const rows = (tracks ?? []).map((t) => ({ t, count: seededVotes(`${drop.id}-${t.id}`) + (votes.includes(t.id) ? 1 : 0) })).sort((a, b) => b.count - a.count);
  const max = rows[0]?.count ?? 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Votá el setlist" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 text-sm text-muted-foreground", children: [
      "Elegí hasta 3 canciones que querés escuchar en el show (",
      votes.length,
      "/3)."
    ] }),
    !tracks ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-24 place-items-center rounded-2xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-muted-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: rows.map(({ t, count }) => {
      const on = votes.includes(t.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative flex items-center gap-3 overflow-hidden rounded-2xl border p-2 ${on ? "border-primary" : "border-border"} bg-card`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-y-0 left-0 bg-primary/15", style: { width: `${Math.round(100 * count / max)}%` }, "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: t.cover, alt: "", loading: "lazy", className: "relative h-10 w-10 rounded-lg object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-sm font-bold", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[11px] tabular-nums text-muted-foreground", children: [
            count.toLocaleString("es-AR"),
            " votos"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayButton, { track: t, queue: tracks }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => toggle(t.id),
            "aria-pressed": on,
            "aria-label": on ? `Quitar voto a ${t.title}` : `Votar ${t.title}`,
            className: `relative grid h-8 shrink-0 place-items-center rounded-full px-3 text-xs font-black ${on ? "bg-primary text-primary-foreground" : "border border-border bg-background"}`,
            children: on ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) : "Votar"
          }
        )
      ] }, t.id);
    }) })
  ] });
}
const heroPhone = "/assets/hero-phone-DkNtcsYZ.jpg";
const qrStreet = "/assets/qr-street-C1c4M060.jpg";
const url$7 = "/assets/lali-phones-CunQ4AL-.webp";
const laliPhones = { url: url$7 };
const url$6 = "/assets/stencil-wall-CFz6uIIx.webp";
const stencilWall = { url: url$6 };
function dayLabel(offset) {
  return new Date(Date.now() + offset * 864e5).toLocaleDateString("es-AR", { day: "2-digit", month: "short" }).replace(".", "").replace("-", " ");
}
function unlockAt(offset) {
  const d = new Date(Date.now() + offset * 864e5);
  d.setHours(20, 30, 0, 0);
  return d.getTime();
}
function useCountdown(target) {
  const [now, setNow] = reactExports.useState(() => Date.now());
  reactExports.useEffect(() => {
    if (!target) return;
    const t = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(t);
  }, [target]);
  if (!target) return "";
  const left = Math.max(0, target - now);
  const d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4), sec = Math.floor(left % 6e4 / 1e3);
  return d > 0 ? `${d}d ${h}h ${m}m` : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
function useRingtone(active) {
  reactExports.useEffect(() => {
    if (!active || typeof window === "undefined") return;
    const AC = window.AudioContext ?? window.webkitAudioContext;
    let ctx = null;
    try {
      ctx = AC ? new AC() : null;
    } catch {
      ctx = null;
    }
    const ring = () => {
      try {
        navigator.vibrate?.([400, 200, 400]);
      } catch {
      }
      if (!ctx) return;
      const t0 = ctx.currentTime;
      for (const [start, freq] of [[0, 440], [0, 480], [0.5, 440], [0.5, 480]]) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.value = freq;
        o.type = "sine";
        g.gain.setValueAtTime(0, t0 + start);
        g.gain.linearRampToValueAtTime(0.08, t0 + start + 0.02);
        g.gain.setValueAtTime(0.08, t0 + start + 0.38);
        g.gain.linearRampToValueAtTime(0, t0 + start + 0.42);
        o.connect(g).connect(ctx.destination);
        o.start(t0 + start);
        o.stop(t0 + start + 0.45);
      }
    };
    ring();
    const t = setInterval(ring, 2500);
    return () => {
      clearInterval(t);
      try {
        navigator.vibrate?.(0);
      } catch {
      }
      void ctx?.close();
    };
  }, [active]);
}
const drops = [
  {
    id: 1,
    title: "Llamada #1 · Fragmentos",
    date: dayLabel(-14),
    offset: -14,
    status: "done",
    x: 18,
    y: 12,
    desc: "Atendiste la primera llamada y armaste el fragmento de audio oculto en el contestador.",
    pts: 300,
    reward: "Sticker 'Corazón LALI'"
  },
  {
    id: 2,
    title: "Pre-save del álbum",
    date: dayLabel(-10),
    offset: -10,
    status: "done",
    x: 62,
    y: 22,
    desc: "Guardaste el álbum antes del estreno y desbloqueaste el arte de tapa animado.",
    pts: 180,
    reward: "Wallpaper animado"
  },
  {
    id: 3,
    title: "Llamada #2 · Mensaje oculto",
    date: dayLabel(-6),
    offset: -6,
    status: "done",
    x: 28,
    y: 38,
    desc: "Escuchaste el mensaje al revés y descifraste el nombre del próximo track.",
    pts: 420,
    reward: "Fragmento 'Fanático'"
  },
  {
    id: 4,
    title: "QR en Palermo",
    date: "Hoy",
    offset: 0,
    status: "active",
    x: 72,
    y: 52,
    desc: "Tres afiches escondidos entre Plaza Serrano y Thames. Escaneá los QR antes de que se agoten los cupos.",
    pts: 500,
    reward: "Entrada al sorteo VIP"
  },
  {
    id: 5,
    title: "Llamada #3 · Número perdido",
    date: dayLabel(2),
    offset: 2,
    status: "locked",
    x: 30,
    y: 68,
    desc: "Un número desconocido va a llamar. Solo los que estén en el Top 200 pueden atender.",
    pts: 600,
    reward: "Preview del track 8"
  },
  {
    id: 6,
    title: "Listening Party",
    date: dayLabel(9),
    offset: 9,
    status: "locked",
    x: 68,
    y: 84,
    desc: "El evento final. Escuchás el álbum completo con LALI antes que nadie. Solo Top 50.",
    pts: 1e3,
    reward: "Souvenir 'Estuve el Día 1'"
  }
];
function MapaView({ onGoMisiones, embedded = false }) {
  const { state } = useDropAuth();
  const dropId = useCurrentDropId();
  const score = state.balances.find((b) => b.campaign_id === dropId)?.score ?? 0;
  const dropMissions = state.missions.filter((m) => m.campaign_id === dropId && m.status === "verified");
  const doneMissions = new Set(state.attempts.filter((a) => a.status === "completed").map((a) => a.mission_id));
  const progressPct = dropMissions.length ? Math.round(100 * dropMissions.filter((m) => doneMissions.has(m.id)).length / dropMissions.length) : 0;
  const [node, setNode] = reactExports.useState(null);
  const [call, setCall] = reactExports.useState(false);
  const [answered, setAnswered] = reactExports.useState(false);
  const [reminders, setReminders] = reactExports.useState([]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: embedded ? "space-y-4" : "space-y-5 px-4", children: [
    embedded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "El recorrido" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Cada punto es una etapa del drop. Tocalos para ver qué pasa en cada lugar." })
    ] }),
    embedded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setCall(true),
        className: "flex w-full items-center gap-3 rounded-2xl border border-primary/40 bg-card p-2 text-left transition-colors active:bg-primary/10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-12 w-12 shrink-0 animate-pulse place-items-center rounded-xl text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneCall, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[11px] uppercase tracking-widest text-muted-foreground", children: "Llamada entrante" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-bold", children: "Número desconocido · tocá para atender" })
          ] })
        ]
      }
    ),
    !embedded && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden rounded-3xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          decoding: "async",
          src: heroPhone,
          alt: "Teléfono rojo entre humo",
          className: "absolute inset-0 h-full w-full object-cover opacity-80"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          decoding: "async",
          src: laliCover.url,
          alt: "Tapa del álbum 'No vayas a atender cuando el demonio llama'",
          className: "absolute -right-5 -top-5 h-32 w-32 rotate-12 rounded-2xl border border-border object-cover shadow-2xl"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3 inline-flex items-center gap-1 rounded-full bg-primary/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
        " DROP #01 · LALI"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "relative text-2xl font-black leading-tight", children: [
        "No vayas a atender ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        " cuando el demonio llama"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "relative mt-2 text-xs text-muted-foreground", children: "Cada día se desbloquea una nueva llamada. Atendé, resolvé y sumá puntos." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setCall(true),
          className: "relative mt-4 flex w-full items-center gap-3 rounded-2xl border border-primary/40 bg-background/40 p-2 text-left backdrop-blur transition-colors active:bg-primary/10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "grid h-14 w-14 shrink-0 animate-pulse place-items-center rounded-2xl text-primary-foreground shadow-[var(--shadow-glow)]",
                style: { backgroundImage: "var(--gradient-drop)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneCall, { className: "h-6 w-6" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[11px] uppercase tracking-widest text-muted-foreground", children: "Llamada entrante" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-bold", children: "Número desconocido · tocá para atender" })
            ] })
          ]
        }
      )
    ] }),
    !embedded && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-2xl border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-baseline justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: [
          "Tu progreso · ",
          progressPct,
          "% del drop"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary", children: [
          score,
          " pts de campaña"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full",
          style: { width: `${progressPct}%`, backgroundImage: "var(--gradient-drop)" }
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative h-[460px] overflow-hidden rounded-3xl border border-border",
        style: {
          backgroundImage: "radial-gradient(circle at 30% 10%, oklch(0.5 0.08 250 / 0.35), transparent 55%), radial-gradient(circle at 80% 90%, oklch(0.7 0.09 70 / 0.22), transparent 55%), linear-gradient(180deg, oklch(0.18 0.012 60), oklch(0.11 0.008 60))"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              loading: "lazy",
              decoding: "async",
              src: stencilWall.url,
              alt: "",
              "aria-hidden": true,
              className: "absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              className: "absolute inset-0 h-full w-full",
              viewBox: "0 0 100 100",
              preserveAspectRatio: "none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "pathGrad", x1: "0", x2: "1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "oklch(0.8 0.09 78)", stopOpacity: "0.9" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "oklch(0.5 0.08 250)", stopOpacity: "0.5" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: drops.map((d, i) => `${i === 0 ? "M" : "L"} ${d.x} ${d.y}`).join(" "),
                    stroke: "url(#pathGrad)",
                    strokeWidth: "0.6",
                    strokeDasharray: "1.4 1.4",
                    fill: "none"
                  }
                )
              ]
            }
          ),
          drops.map((d) => {
            const active = d.status === "active";
            const locked = d.status === "locked";
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setNode(d),
                className: "absolute -translate-x-1/2 -translate-y-1/2 transition-transform active:scale-90",
                style: { left: `${d.x}%`, top: `${d.y}%` },
                "aria-label": d.title,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center", children: [
                  active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "absolute inset-0 -m-2 animate-ping rounded-full opacity-60",
                      style: { backgroundImage: "var(--gradient-drop)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative grid h-11 w-11 place-items-center rounded-full border-2 " + (active ? "border-transparent text-primary-foreground shadow-[var(--shadow-glow)]" : "border-border bg-muted text-muted-foreground"),
                      style: active ? { backgroundImage: "var(--gradient-drop)" } : void 0,
                      children: locked ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 whitespace-nowrap rounded-full bg-background/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide backdrop-blur", children: locked ? `en ${Math.max(1, d.offset)}d` : d.date })
                ] })
              },
              d.id
            );
          })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "overflow-hidden rounded-2xl border border-primary/40 bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          decoding: "async",
          src: qrStreet,
          alt: "Afiche con QR en la calle",
          loading: "lazy",
          className: "h-32 w-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-primary", children: "Llamada activa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 text-lg font-bold", children: "QR en Palermo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "3 afiches con QR escondidos entre Plaza Serrano y Thames. Escanealos y sumá 500 puntos." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onGoMisiones,
            className: "mt-3 w-full rounded-xl py-3 text-sm font-bold text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: "Atender llamada →"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open: !!node, onOpenChange: (o) => !o && setNode(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerContent, { className: "max-h-[85vh]", children: node && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { className: "text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-primary", children: node.status === "done" ? "Demostración" : node.status === "active" ? "Demostración" : `Se desbloquea el ${node.date}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { className: "text-xl font-black", children: node.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { className: "text-sm", children: node.desc })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 px-4 pb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Puntos de muestra" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black text-primary", children: [
              "+",
              node.pts
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Recompensa" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold leading-snug", children: node.reward })
          ] })
        ] }),
        node.status === "done" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/5 p-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-4 w-4 shrink-0 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Recompensa de muestra; no fue acreditada a tu cuenta." })
        ] }),
        node.status === "active" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => {
              setNode(null);
              onGoMisiones();
            },
            className: "w-full rounded-xl py-3 text-sm font-black text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: "Ir a la misión"
          }
        ),
        node.status === "locked" && /* @__PURE__ */ jsxRuntimeExports.jsx(LockedCountdown, { offset: node.offset }),
        node.status === "locked" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => {
              setReminders((r) => r.includes(node.id) ? r : [...r, node.id]);
              toast.success("Te avisamos cuando se desbloquee", {
                description: `Fecha de desbloqueo: ${node.date}.`
              });
            },
            className: "flex w-full items-center justify-center gap-2 rounded-xl border border-primary/40 py-3 text-sm font-bold text-primary",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
              reminders.includes(node.id) ? "Recordatorio activado ✓" : "Avisarme cuando abra"
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      IncomingCall,
      {
        open: call,
        answered,
        onAnswer: () => setAnswered(true),
        onClose: () => {
          setCall(false);
          setTimeout(() => setAnswered(false), 300);
        },
        onGoMisiones: () => {
          setCall(false);
          setAnswered(false);
          onGoMisiones();
        }
      }
    )
  ] });
}
function IncomingCall({
  open,
  answered,
  onAnswer,
  onClose,
  onGoMisiones
}) {
  const [secs, setSecs] = reactExports.useState(0);
  useRingtone(open && !answered);
  reactExports.useEffect(() => {
    if (!answered) {
      setSecs(0);
      return;
    }
    const t = setInterval(() => setSecs((s) => s + 1), 1e3);
    return () => clearInterval(t);
  }, [answered]);
  const mmss2 = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerContent, { className: "max-h-[85vh]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: answered ? `Demostración de llamada · ${mmss2}` : "Llamada entrante" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { className: "sr-only", children: "Llamada del drop" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 px-6 pb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative ${answered ? "" : "animate-pulse"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            decoding: "async",
            src: laliPhones.url,
            alt: "LALI atendiendo dos teléfonos",
            className: "h-28 w-28 rounded-full border-2 border-primary/60 object-cover shadow-[var(--shadow-glow)]"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneCall, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black", children: "Número desconocido" }),
      answered ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-primary", children: "Transcripción" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 italic text-muted-foreground", children: "“…te dije que no atiendas. Ahora ya es tarde. El afiche está a tres cuadras de Plaza Serrano, debajo de algo rojo. Tenés hasta las 23:59.”" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex w-full items-end gap-1", children: Array.from({ length: 28 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "flex-1 rounded-sm bg-primary/70",
            style: { height: `${8 + i * 7 % 26}px` }
          },
          i
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onGoMisiones,
            className: "w-full rounded-xl py-3 text-sm font-black text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: "Ver la pista en Misiones"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: onClose,
            className: "flex items-center gap-2 text-xs font-bold text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "h-4 w-4" }),
              " Cortar"
            ]
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex w-full items-center justify-around", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onClose,
            className: "grid h-16 w-16 place-items-center rounded-full bg-muted text-foreground",
            "aria-label": "Rechazar",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onAnswer,
            className: "grid h-16 w-16 place-items-center rounded-full text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            "aria-label": "Atender",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneCall, { className: "h-6 w-6" })
          }
        )
      ] })
    ] })
  ] }) });
}
function LockedCountdown({ offset }) {
  const left = useCountdown(unlockAt(offset));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-3 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-muted-foreground", children: "Se desbloquea en" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-2xl font-black tabular-nums", children: left })
  ] });
}
const url$5 = "/assets/sticker-nvaa-B32RZAqu.webp";
const stickerNvaa = { url: url$5 };
const url$4 = "/assets/simbolos-33-B1fpzSeA.webp";
const simbolos33 = { url: url$4 };
const url$3 = "/assets/lali-logo-Cn0h4Q1S.webp";
const laliLogo = { url: url$3 };
const url$2 = "/assets/fanatico-single-B5Uzvt3s.webp";
const fanaticoSingle = { url: url$2 };
const url$1 = "/assets/lali-auto-IlawJ0OP.webp";
const laliAuto = { url: url$1 };
const rewards = [
  { img: stickerNvaa.url, label: "Sticker: No vayas a atender cuando el demonio llama", need: 1 },
  { img: fanaticoSingle.url, label: "Fragmento: 'Fanático'", need: 2 },
  { img: laliAuto.url, label: "Foto exclusiva #01", need: 4 },
  { img: simbolos33.url, label: "Sticker: pentagrama 33", need: 6 },
  { img: laliCover.url, label: "Arte alternativo del álbum", need: 9 },
  { img: laliLogo.url, label: "Insignia LALIVERSE", need: 12 }
];
const DROP_MISSIONS = ["lali-stream", "lali-trivia", "lali-order", "lali-qr", "lali-ar"];
function PasaporteView({ embedded = false }) {
  const { state, mode } = useDropAuth();
  const isUser = mode === "user";
  const completed = state.attempts.filter((a) => a.status === "completed" && a.general_award > 0);
  const done = isUser ? completed.length : 5;
  const missionsDone = isUser ? new Set(completed.map((a) => a.mission_id).filter((id) => DROP_MISSIONS.includes(id))).size : 3;
  const vip = missionsDone >= DROP_MISSIONS.length;
  const unlockedCount = rewards.filter((r) => done >= r.need).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: embedded ? "" : "px-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      embedded ? /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Recompensas" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black", children: "Pasaporte" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: embedded ? "Completá misiones para desbloquear premios y el acceso VIP." : "Tus recompensas del recorrido LALI." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative mb-6 overflow-hidden rounded-3xl border border-primary/50 bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 w-full overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            decoding: "async",
            src: eventCrowd,
            alt: "Público en el listening party",
            loading: "lazy",
            className: "h-full w-full object-cover opacity-70"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 pt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-primary", children: "Acceso VIP · Primeros 150" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Listening Party" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "LALI · No vayas a atender cuando el demonio llama" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-6 w-6 text-primary" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mx-auto my-2 grid h-40 w-40 place-items-center rounded-2xl border p-3 ${vip ? "border-primary bg-primary/15" : "border-dashed border-primary/40 bg-primary/5"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-12 w-12 place-items-center rounded-full bg-primary/15", children: vip ? /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "h-6 w-6 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-6 w-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold leading-tight", children: vip ? "¡Estás en la lista!" : "Acceso bloqueado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-snug text-muted-foreground", children: vip ? "Completaste todos los retos. Te confirmamos el lugar por mail." : `Completá los ${DROP_MISSIONS.length} retos del drop para entrar a los primeros 150.` })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex justify-between text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Retos del drop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              missionsDone,
              " de ",
              DROP_MISSIONS.length
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full transition-all", style: { width: `${missionsDone / DROP_MISSIONS.length * 100}%`, backgroundImage: "var(--gradient-drop)" } }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 -translate-x-6 rounded-full bg-background" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 border-t border-dashed border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 translate-x-6 rounded-full bg-background" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }), label: "Sábado 2 Abr · 21:00 hs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }), label: "Complejo Art Media" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground", children: [
      "Colección · ",
      unlockedCount,
      " de ",
      rewards.length
    ] }),
    !isUser && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "-mt-2 mb-3 text-xs text-muted-foreground", children: "Colección de ejemplo. Ingresá con tu cuenta para armar la tuya." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: rewards.map((r) => {
      const locked = done < r.need;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "overflow-hidden rounded-2xl border border-border bg-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-24 bg-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  decoding: "async",
                  src: r.img,
                  alt: r.label,
                  loading: "lazy",
                  className: "h-full w-full object-cover",
                  style: { opacity: locked ? 0.25 : 1 }
                }
              ),
              locked && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-7 w-7 text-muted-foreground" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-wider text-muted-foreground", children: locked ? `${r.need} ${r.need === 1 ? "misión" : "misiones"}` : "Desbloqueado" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs font-semibold", children: locked ? "Bloqueado" : r.label })
            ] })
          ]
        },
        r.label
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-2xl border border-dashed border-border bg-card/50 p-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold", children: '🏆 Souvenir "Estuve el Día 1"' }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: vip ? "Se activa el día del evento al escanear tu QR en la entrada." : "Se activa cuando se desbloquee tu acceso al evento." })
    ] })
  ] });
}
function Row({ icon, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-6 w-6 place-items-center rounded-full bg-primary/20 text-primary", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
  ] });
}
const GENERIC_REWARDS = [
  { label: "Insignia de fan", need: 1 },
  { label: "Wallpaper exclusivo", need: 2 },
  { label: "Participación en el sorteo de entradas", need: 3 }
];
function DropHome({ drop, onGo }) {
  const { state, mode } = useDropAuth();
  const fetchRanking = useServerFn(getRanking);
  const [rank, setRank] = reactExports.useState(null);
  const [remind, setRemind] = reactExports.useState(() => {
    try {
      return localStorage.getItem(`drop-aviso-${drop.id}`) === "1";
    } catch {
      return false;
    }
  });
  reactExports.useEffect(() => {
    setRank(null);
    if (mode !== "user" || drop.status === "upcoming") return;
    fetchRanking({ data: { campaign: drop.id, scope: "Global" } }).then((r) => setRank(r.me?.rank ?? null)).catch(() => setRank(null));
  }, [mode, drop.id, drop.status]);
  const missions = state.missions.filter((m) => m.campaign_id === drop.id && m.status === "verified");
  const doneIds = new Set(state.attempts.filter((a) => a.status === "completed").map((a) => a.mission_id));
  const done = missions.filter((m) => doneIds.has(m.id)).length;
  const score = state.balances.find((b) => b.campaign_id === drop.id)?.score ?? 0;
  const pct = missions.length ? Math.round(100 * done / missions.length) : 0;
  const todayKey = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(/* @__PURE__ */ new Date());
  const dailyGame = missions.find((m) => isDailyRotation(m.id) && !state.attempts.some((a) => a.mission_id === m.id && a.status === "completed" && a.period_key === todayKey));
  const featured = dailyGame ?? missions.find((m) => !doneIds.has(m.id)) ?? missions[0];
  const todayFormat = featured ? formatOfDay(featured.id) : void 0;
  const active = drop.status === "active";
  const layout = resolveLayout(drop);
  const render = (id) => {
    if (drop.status === "upcoming" && NEEDS_OPEN.includes(id)) return null;
    switch (id) {
      case "intro":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          drop.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-muted-foreground", children: drop.description }),
          drop.kind !== "noticia" && /* @__PURE__ */ jsxRuntimeExports.jsx(ListenButtons, { query: drop.kind === "show" ? drop.artist : `${drop.artist} ${drop.title}` })
        ] });
      case "progreso":
        return drop.status !== "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-3xl p-4 text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest opacity-80", children: drop.status === "archived" ? "Tu resultado final" : "Tu progreso en este drop" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-3 gap-2 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black tabular-nums", children: score.toLocaleString("es-AR") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] opacity-80", children: [
                "pts de ",
                drop.artist
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black tabular-nums", children: rank ? `#${rank}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] opacity-80", children: "ranking" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black tabular-nums", children: [
                done,
                "/",
                missions.length
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] opacity-80", children: "misiones" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1.5 overflow-hidden rounded-full bg-background/25", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full bg-background", style: { width: `${pct}%` } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs opacity-90", children: mode !== "user" ? "Creá una cuenta para sumar puntos y aparecer en el ranking." : drop.status === "archived" ? "Este drop finalizó: tu resultado quedó guardado." : pct === 100 ? "¡Completaste todo! Mantené tu racha con las misiones diarias." : "Los puntos de este drop cuentan solo para su ranking. Tus puntos generales están en tu perfil." }),
          mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "secondary", className: "mt-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: { mode: "signup" }, children: "Crear cuenta" }) })
        ] });
      case "proximamente":
        return drop.status === "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-3xl border border-border bg-card p-5 text-center", children: [
          drop.launchAt ? /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { to: drop.launchAt }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-black", children: "Muy pronto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Las misiones, el ranking y las recompensas se habilitan cuando abra el drop. Mientras tanto, pre-guardá el álbum en Spotify desde Misiones." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "mt-4 w-full", variant: remind ? "secondary" : "default", onClick: () => {
            const next = !remind;
            setRemind(next);
            try {
              localStorage.setItem(`drop-aviso-${drop.id}`, next ? "1" : "0");
            } catch {
            }
            toast.success(next ? `Te avisamos cuando abra el drop de ${drop.artist}` : "Aviso desactivado");
          }, children: [
            remind ? /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, {}),
            remind ? "Aviso activado" : "Avisarme cuando abra"
          ] })
        ] });
      case "mision":
        return featured && drop.status !== "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-xl font-black", children: active ? "Tu próxima misión" : "Misiones del drop" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onGo("misiones"), className: "relative block w-full overflow-hidden rounded-3xl border border-primary/40 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.cover, alt: "", className: "absolute inset-0 h-full w-full object-cover opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-widest text-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3.5 w-3.5" }),
                todayFormat ? `Juego del día · ${FORMAT_INFO[todayFormat].icon} ${FORMAT_INFO[todayFormat].name}` : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  featured.kind === "trivia" ? "Trivia" : featured.kind === "clue" ? "Acertijo" : featured.kind === "order" ? "Para ordenar" : "Desafío",
                  featured.repeat_period === "daily" ? " · diaria" : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-lg font-black leading-tight", children: featured.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm font-bold text-primary", children: [
                "+",
                featured.campaign_reward,
                " pts de ",
                drop.artist
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-4 inline-flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-black text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: [
                active ? doneIds.has(featured.id) ? "Ver misiones" : "Jugar ahora" : "Ver misiones",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "mt-3 w-full", onClick: () => onGo("misiones"), children: [
            "Ver las ",
            missions.length,
            " misiones"
          ] })
        ] });
      case "premios":
        return drop.prizes?.length && drop.status !== "upcoming" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Premios del ranking" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm text-muted-foreground", children: drop.status === "archived" ? "Lo que se ganaron los primeros del ranking." : "Cuando cierre el drop, los primeros del ranking se llevan:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: drop.prizes.map((p, i) => {
            const inside = rank !== null && rank <= p.top;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-3 rounded-2xl border p-3 ${inside ? "border-primary/60 bg-primary/10" : "border-border bg-card"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-12 w-12 shrink-0 place-items-center rounded-xl text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: i === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-5 w-5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-black uppercase tracking-widest text-primary", children: [
                  "Top ",
                  p.top
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold leading-snug", children: p.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: rank === null ? `Los primeros ${p.top} del ranking` : inside ? `¡Estás adentro! Vas #${rank}` : `Vas #${rank}: te faltan ${rank - p.top} puestos` })
              ] })
            ] }, p.top);
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground", children: [
            "A igual puntaje, queda arriba quien llegó primero. ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/terminos#premios", className: "underline", children: "Reglas y premios" })
          ] }),
          active && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "mt-3 w-full", onClick: () => onGo("ranking"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, {}),
            " Ver el ranking"
          ] })
        ] }) : null;
      case "merch":
        return drop.merch?.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/tienda", search: { a: artistSlug(drop.artist) }, className: "flex items-center gap-3 rounded-2xl border border-border bg-card p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: drop.merch[0].image, alt: "", loading: "lazy", decoding: "async", className: "h-14 w-14 rounded-xl object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold", children: [
              "Tienda oficial de ",
              drop.artist
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              drop.merch.length,
              " productos",
              drop.merch.some((m) => m.top) ? ", algunos exclusivos del ranking" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-5 w-5 text-primary" })
        ] }) : null;
      case "recorrido":
        return drop.id === "lali" && /* @__PURE__ */ jsxRuntimeExports.jsx(MapaView, { embedded: true, onGoMisiones: () => onGo("misiones") });
      case "recompensas":
        return drop.id === "lali" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PasaporteView, { embedded: true }) : drop.status !== "upcoming" && !drop.prizes?.length && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Recompensas" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm text-muted-foreground", children: drop.status === "archived" ? "Lo que se podía ganar en este drop." : "Completá misiones para desbloquearlas." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: GENERIC_REWARDS.map((r) => {
            const got = done >= r.need;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-3 rounded-2xl border p-3 ${got ? "border-primary/50 bg-primary/10" : "border-border bg-card"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `grid h-10 w-10 place-items-center rounded-xl ${got ? "text-primary-foreground" : "bg-muted text-muted-foreground"}`, style: got ? { backgroundImage: "var(--gradient-drop)" } : void 0, children: got ? /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: r.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: got ? "Desbloqueada" : `Completá ${r.need} ${r.need === 1 ? "misión" : "misiones"} (${Math.min(done, r.need)}/${r.need})` })
              ] })
            ] }, r.label);
          }) })
        ] });
      case "accesos":
        return drop.status !== "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onGo("ranking"), className: "rounded-2xl border border-border bg-card p-4 text-left", children: [
            drop.status === "archived" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "h-5 w-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-bold", children: drop.status === "archived" ? "Ranking final" : "Ranking" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Los fans que más sumaron" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onGo("comunidad"), className: "rounded-2xl border border-border bg-card p-4 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "💬" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm font-bold", children: drop.fandom }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "La comunidad del drop" })
          ] })
        ] });
      case "fechas":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(ShowDatesBlock, { drop });
      case "tracklist":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(TracklistBlock, { drop, pct });
      case "setlist":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(SetlistBlock, { drop });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 px-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DropHero, { drop, style: layout.hero }),
    layout.blocks.filter((b) => !b.hidden).map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Fragment, { children: render(b.id) }, b.id))
  ] });
}
const guestQuestions = [
  { question: "¿Cuál de estos álbumes es de LALI?", options: ["BRAVA", "Quimera", "Por cesárea"], answer: 0 },
  { question: "¿Quién lanzó Quimera?", options: ["Dillom", "María Becerra", "LALI"], answer: 1 },
  { question: "¿Quién lanzó Por cesárea?", options: ["TINI", "LALI", "Dillom"], answer: 2 }
];
function guestPracticeResult(answers) {
  return { correct: guestQuestions.filter((q, i) => answers[i] === q.answer).length, total: guestQuestions.length, generalAward: 0, campaignAward: 0 };
}
const url = "/assets/drop-logo-2026-Bp3vcWT7.webp";
const logo = { url };
function MissionGame({ kind, missionId, verified, onFinish }) {
  const { mode, refresh } = useDropAuth();
  const drop = useCurrentDrop();
  if (missionId.endsWith("-presave") && drop.status !== "active") return /* @__PURE__ */ jsxRuntimeExports.jsx(PresaveMission, { onDone: () => toast.success(drop.status === "upcoming" ? "¡Pre-guardado! Tus puntos se suman cuando abra el drop." : "¡Guardado en tu Spotify!") });
  if (verified && mode === "user") return /* @__PURE__ */ jsxRuntimeExports.jsx(VerifiedGame, { missionId, kind, onFinish: async (result) => {
    await refresh();
    onFinish(result.general_award);
  } });
  if (kind === "trivia" && mode === "guest") return /* @__PURE__ */ jsxRuntimeExports.jsx(GuestTrivia, {});
  if (kind === "order") return /* @__PURE__ */ jsxRuntimeExports.jsx(OrderDemo, { missionId });
  if (kind === "stream" || kind === "scan" || kind === "ar") return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SimulatedExperience, { kind, missionId, onDone: () => toast.success(mode === "user" ? "¡Completado!" : "¡Completado! En modo invitado los puntos no se guardan.") }),
    mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Modo invitado: creá una cuenta para sumar estos puntos al ranking." })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: laliCover.url, alt: "Arte de la experiencia", className: "mx-auto h-24 w-24 rounded-2xl object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Headphones, { className: "mx-auto h-10 w-10 text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: mode !== "user" ? "Ingresá con tu cuenta para jugar esta misión" : "Esta misión se habilita pronto" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: mode !== "user" ? "Los acertijos guardan tu progreso, por eso necesitan una cuenta." : "Te avisamos cuando esté disponible." })
  ] });
}
function GuestTrivia() {
  const [answers, setAnswers] = reactExports.useState([]);
  const [shown, setShown] = reactExports.useState(null);
  const question = guestQuestions[answers.length];
  const result = guestPracticeResult(answers);
  if (shown) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnswerFeedback, { data: shown, last: answers.length >= guestQuestions.length, onNext: () => setShown(null) }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: "Trivia de práctica · sin puntos ni ranking" }),
    question ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Pregunta ",
        answers.length + 1,
        " / ",
        guestQuestions.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: question.question }),
      question.options.map((option, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "h-auto w-full justify-start whitespace-normal py-3 text-left", onClick: () => {
        setShown({ q: question.question, options: question.options, answer: index, correct: question.answer, right: index === question.answer });
        setAnswers((previous) => [...previous, index]);
      }, children: option }, option))
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "status", className: "font-bold", children: [
        "Resultado: ",
        result.correct,
        " / ",
        result.total,
        " respuestas correctas"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", onClick: () => setAnswers([]), children: "Volver a jugar" })
    ] })
  ] });
}
function VerifiedGame({ missionId, kind, onFinish }) {
  const action = useServerFn(missionAction);
  const [attempt, setAttempt] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [seconds, setSeconds] = reactExports.useState(20);
  const [code, setCode] = reactExports.useState("");
  const [feedback, setFeedback] = reactExports.useState(null);
  async function advance() {
    if (!feedback) return;
    const next = feedback.next;
    setFeedback(null);
    setAttempt(next);
    if (next.status === "completed") {
      setBusy(true);
      try {
        await onFinish(next);
      } finally {
        setBusy(false);
      }
    }
  }
  const [sequence, setSequence] = reactExports.useState(() => orderGame(missionId).start);
  async function send(type, payload) {
    setBusy(true);
    setError("");
    try {
      const result = await action({ data: { action: type, payload } });
      if (type === "answer" && result.feedback) {
        setFeedback({ ...result.feedback, next: result });
        return;
      }
      setAttempt(result);
      if (result.status === "completed") await onFinish(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos validar la respuesta.");
    } finally {
      setBusy(false);
    }
  }
  reactExports.useEffect(() => {
    void send("start", { mission_id: missionId });
  }, [missionId]);
  reactExports.useEffect(() => {
    if (!attempt || attempt.status === "completed") return;
    const update = () => setSeconds(Math.max(0, Math.ceil((new Date(attempt.deadline).getTime() - Date.now()) / 1e3)));
    update();
    const timer = setInterval(update, 1e3);
    return () => clearInterval(timer);
  }, [attempt]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", className: "text-sm text-destructive", children: [
      error,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => send("start", { mission_id: missionId }), children: "Retomar intento" })
    ] }),
    !attempt && !error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Cargando intento…" }),
    feedback && /* @__PURE__ */ jsxRuntimeExports.jsx(AnswerFeedback, { data: feedback, last: feedback.next.status === "completed", onNext: () => void advance() }),
    !feedback && attempt?.question && kind === "trivia" && /* @__PURE__ */ jsxRuntimeExports.jsx(TriviaQuestion, { attempt, seconds, busy, onAnswer: (index) => send("answer", { attempt_id: attempt.id, index: attempt.index, answer: seconds === 0 ? -1 : index }) }),
    attempt?.status === "playing" && kind === "clue" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm", children: [
        "Código de la pista",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "mt-2 w-full rounded-lg border border-input bg-background p-3", value: code, onChange: (e) => setCode(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { disabled: busy || !code.trim(), onClick: () => send("check", { attempt_id: attempt.id, code }), children: "Verificar pista" })
    ] }),
    attempt?.status === "playing" && (kind === "stream" || kind === "scan" || kind === "ar") && /* @__PURE__ */ jsxRuntimeExports.jsx(SimulatedExperience, { kind, missionId, busy, onDone: () => send("check", { attempt_id: attempt.id }) }),
    attempt?.status === "playing" && kind === "order" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(OrderBoard, { missionId, order: sequence, setOrder: setSequence, disabled: busy }),
      attempt.checks > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Ese orden no era. Te quedan intentos: probá de nuevo." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: () => send("check", { attempt_id: attempt.id, sequence }), children: "Confirmar orden" })
    ] }),
    busy && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Validando…" })
  ] });
}
function AnswerFeedback({ data, last, onNext }) {
  const correctText = data.options[data.correct];
  const [left, setLeft] = reactExports.useState(3);
  reactExports.useEffect(() => {
    if (last) return;
    if (left <= 0) {
      onNext();
      return;
    }
    const t = setTimeout(() => setLeft((n) => n - 1), 1e3);
    return () => clearTimeout(t);
  }, [left, last]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-4 text-center ${data.right ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-black", children: data.right ? "¡Correcto!" : data.answer === -1 ? "Se acabó el tiempo" : "Incorrecto" }),
      !data.right && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-foreground", children: [
        "La respuesta correcta era ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-black", children: correctText })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm font-bold", children: data.q }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.options.map((option, index) => {
      const isCorrect = index === data.correct;
      const isMine = index === data.answer;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm ${isCorrect ? "border-emerald-500 bg-emerald-500/10 font-bold" : isMine ? "border-rose-500 bg-rose-500/10 line-through" : "border-border text-muted-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: option }),
        isCorrect ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-emerald-400" }) : isMine ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-rose-400", children: "Tu respuesta" }) : null
      ] }, option);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", onClick: onNext, children: last ? "Ver resultado" : `Siguiente pregunta (${Math.max(left, 0)})` })
  ] });
}
const orderGame = (missionId) => ORDER_GAMES[missionId] ?? ORDER_GAMES["lali-order"];
function OrderBoard({ missionId, order, setOrder, disabled }) {
  const game = orderGame(missionId);
  const move = (index, dir) => setOrder((s) => {
    const n = [...s];
    [n[index], n[index + dir]] = [n[index + dir], n[index]];
    return n;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: game.prompt }),
    order.map((id, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-border bg-card p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-black text-primary", children: index + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 flex-1 text-sm font-semibold leading-snug", children: game.items[id] ?? `Pieza ${id}` }),
      [-1, 1].map((dir) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "outline", "aria-label": dir === -1 ? "Subir" : "Bajar", disabled: disabled || index + dir < 0 || index + dir >= order.length, onClick: () => move(index, dir), children: dir === -1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, {}) }, dir))
    ] }, id))
  ] });
}
function TriviaQuestion({ attempt, seconds, busy, onAnswer }) {
  const question = attempt.question;
  const format = question.format;
  const info = format ? FORMAT_INFO[format] : void 0;
  const header = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-bold text-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      info ? `${info.icon} ${info.name} · ` : "",
      "Pregunta ",
      attempt.index + 1,
      " / ",
      attempt.total
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      seconds,
      "s"
    ] })
  ] });
  const timeout = seconds === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Tiempo agotado; la respuesta de esta pregunta no suma." });
  if (format === "vf") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    header,
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-2xl border border-border bg-card p-5 text-center text-lg font-black leading-snug", children: question.q }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: question.options.map((option, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { disabled: busy, className: `h-16 text-base font-black ${index === 0 ? "bg-emerald-500 text-white hover:bg-emerald-500/90" : "bg-rose-500 text-white hover:bg-rose-500/90"}`, onClick: () => onAnswer(index), children: [
      index === 0 ? "✓ " : "✕ ",
      option
    ] }, option)) }),
    timeout
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    header,
    format === "emoji" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs font-bold uppercase tracking-widest text-muted-foreground", children: info.prompt }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-2 text-center text-5xl leading-tight tracking-widest", children: question.q })
    ] }) : format === "titulo" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs font-bold uppercase tracking-widest text-muted-foreground", children: info.prompt }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-2xl border border-dashed border-primary/50 p-4 text-center text-xl font-black", children: question.q.replace("___", "______") })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: question.q }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: question.options.map((option, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", disabled: busy, className: "h-auto w-full justify-start whitespace-normal py-3 text-left", onClick: () => onAnswer(index), children: option }, option)) }),
    timeout
  ] });
}
function OrderDemo({ missionId }) {
  const [order, setOrder] = reactExports.useState(() => orderGame(missionId).start);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(OrderBoard, { missionId, order, setOrder }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Práctica · creá una cuenta para validar tu orden y sumar puntos." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", onClick: () => toast.message("En modo invitado el orden no se valida. Creá una cuenta para jugar por puntos."), children: "Confirmar orden" })
  ] });
}
function SimulatedExperience({ kind, missionId, busy, onDone }) {
  if (missionId?.endsWith("-presave")) return /* @__PURE__ */ jsxRuntimeExports.jsx(PresaveMission, { busy, onDone });
  if (kind === "stream") return /* @__PURE__ */ jsxRuntimeExports.jsx(StreamSim, { busy, onDone });
  if (kind === "scan") return /* @__PURE__ */ jsxRuntimeExports.jsx(ScanSim, { busy, onDone });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ArSim, { busy, onDone });
}
function DemoStream({ busy, onDone }) {
  const PLAYS = 3;
  const SECONDS = 6;
  const [plays, setPlays] = reactExports.useState(0);
  const [progress, setProgress] = reactExports.useState(0);
  const [playing, setPlaying] = reactExports.useState(false);
  const search = useServerFn(searchCatalog);
  const audio = reactExports.useRef(null);
  reactExports.useEffect(() => {
    search({ data: { q: "LALI Fanático" } }).then((r) => {
      const t = r.tracks.find((x) => /fan[aá]tico/i.test(x.title)) ?? r.tracks[0];
      if (t?.preview) audio.current = new Audio(t.preview);
    }).catch(() => {
    });
    return () => {
      audio.current?.pause();
    };
  }, []);
  reactExports.useEffect(() => {
    const el = audio.current;
    if (el) {
      if (playing) {
        el.currentTime = 0;
        void el.play().catch(() => {
        });
      } else el.pause();
    }
  }, [playing]);
  reactExports.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setProgress((p) => {
      const next = p + 100 / (SECONDS * 10);
      if (next >= 100) {
        setPlaying(false);
        setPlays((n) => n + 1);
        return 0;
      }
      return next;
    }), 100);
    return () => clearInterval(timer);
  }, [playing]);
  const done = plays >= PLAYS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: fanaticoSingle.url, alt: "Portada de Fanático", className: `mx-auto h-40 w-40 rounded-2xl object-cover shadow-lg transition-transform ${playing ? "scale-105" : ""}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black", children: "Fanático" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "LALI · No vayas a atender cuando el demonio llama" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full rounded-full bg-primary transition-[width] duration-100", style: { width: `${done ? 100 : progress}%` } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-2", children: Array.from({ length: PLAYS }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `grid h-8 w-8 place-items-center rounded-full border text-xs font-bold ${i < plays ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`, children: i < plays ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : i + 1 }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: done ? "¡Listo! Escuchaste Fanático 3 veces." : `Reproducción ${Math.min(plays + 1, PLAYS)} de ${PLAYS}` }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: onDone, children: "Sumar mis puntos" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", onClick: () => setPlaying((p) => !p), children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, {}),
      " Pausar"
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Play, {}),
      " Reproducir"
    ] }) })
  ] });
}
function StreamSim({ busy, onDone }) {
  const [connected, setConnected] = reactExports.useState(false);
  const [demo, setDemo] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const sync = () => setConnected(isSpotifyConnected());
    sync();
    window.addEventListener("drop-spotify", sync);
    return () => window.removeEventListener("drop-spotify", sync);
  }, []);
  if (demo) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DemoStream, { busy, onDone }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDemo(false), className: "w-full text-center text-xs font-bold text-muted-foreground", children: "Volver a Spotify" })
  ] });
  if (connected) return /* @__PURE__ */ jsxRuntimeExports.jsx(SpotifyStream, { busy, onDone });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: fanaticoSingle.url, alt: "Portada de Fanático", className: "mx-auto h-40 w-40 rounded-2xl object-cover shadow-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black", children: 'Escuchá "Fanático" 3 veces' }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Conectá tu Spotify y contamos tus reproducciones de verdad." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-[#1DB954] text-black hover:bg-[#1ed760]", onClick: () => void connectSpotify(window.location.pathname + window.location.search), children: "Conectar Spotify" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDemo(true), className: "text-xs font-bold text-muted-foreground underline-offset-2 hover:underline", children: "Probar en modo demo" })
  ] });
}
function SpotifyStream({ busy, onDone }) {
  const PLAYS = 3;
  const [plays, setPlays] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const check = async () => {
    setLoading(true);
    setError(null);
    try {
      const since = Date.now() - 24 * 3600 * 1e3;
      const list = await recentPlays();
      setPlays(list.filter((p) => /fan[aá]tico/i.test(p.name) && p.artists.some((a) => /lali/i.test(a)) && new Date(p.playedAt).getTime() >= since).length);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos leer tu Spotify.");
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    void check();
    const onFocus = () => void check();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);
  const count = Math.min(plays ?? 0, PLAYS);
  const done = count >= PLAYS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: fanaticoSingle.url, alt: "Portada de Fanático", className: "mx-auto h-40 w-40 rounded-2xl object-cover shadow-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black", children: "Fanático" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Contamos tus reproducciones en Spotify de las últimas 24 horas" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-2", children: Array.from({ length: PLAYS }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `grid h-8 w-8 place-items-center rounded-full border text-xs font-bold ${i < count ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`, children: i < count ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : i + 1 }, i)) }),
    error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: plays === null ? "Revisando tu Spotify…" : done ? "¡Listo! Spotify confirma tus 3 reproducciones." : `Llevás ${count} de ${PLAYS}. Escuchala completa y volvé.` }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: onDone, children: "Sumar mis puntos" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-[#1DB954] text-black hover:bg-[#1ed760]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://open.spotify.com/search/LALI%20Fan%C3%A1tico", target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Play, {}),
        " Abrir Spotify"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", disabled: loading, onClick: () => void check(), children: loading ? "Revisando…" : "Actualizar" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => disconnectSpotify(), className: "text-[11px] text-muted-foreground underline-offset-2 hover:underline", children: "Desconectar Spotify" })
  ] });
}
function PresaveMission({ busy, onDone }) {
  const drop = useCurrentDrop();
  const albumName = drop.spotifyAlbum ?? drop.title;
  const presaveKey = `drop-presave-${drop.id}`;
  const [connected, setConnected] = reactExports.useState(false);
  const [scoped, setScoped] = reactExports.useState(false);
  const [album, setAlbum] = reactExports.useState(void 0);
  const [saved, setSaved] = reactExports.useState(false);
  const [working, setWorking] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const sync = () => {
      setConnected(isSpotifyConnected());
      setScoped(canSaveToLibrary());
    };
    sync();
    window.addEventListener("drop-spotify", sync);
    return () => window.removeEventListener("drop-spotify", sync);
  }, []);
  reactExports.useEffect(() => {
    if (!connected || !scoped) return;
    let cancelled = false;
    (async () => {
      try {
        const found = await findAlbum(drop.artist, albumName);
        if (cancelled) return;
        setAlbum(found);
        if (found) setSaved(await isAlbumSaved(found.id));
        else {
          try {
            setSaved(localStorage.getItem(presaveKey) === "1");
          } catch {
          }
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "No pudimos conectar con Spotify.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [connected, scoped, drop.id]);
  const save = async () => {
    setWorking(true);
    setError(null);
    try {
      if (album) {
        await saveAlbum(album.id);
        if (!await isAlbumSaved(album.id)) throw new Error("Spotify no confirmó el guardado. Probá de nuevo.");
      } else {
        try {
          localStorage.setItem(presaveKey, "1");
        } catch {
        }
      }
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos guardar el álbum.");
    } finally {
      setWorking(false);
    }
  };
  const reconnect = () => void connectSpotify(window.location.pathname + window.location.search);
  const cover = album?.cover || drop.album;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: cover, alt: `Portada de ${albumName}`, className: "mx-auto h-40 w-40 rounded-2xl object-cover shadow-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black", children: albumName }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: drop.artist })
    ] }),
    !connected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "Conectá tu Spotify y ",
        drop.status === "upcoming" ? "pre-guardá el álbum para tenerlo apenas salga" : "guardá el álbum en tu biblioteca",
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-[#1DB954] text-black hover:bg-[#1ed760]", onClick: reconnect, children: "Conectar Spotify" })
    ] }) : !scoped ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Para guardar el álbum, DROP necesita un permiso nuevo en tu Spotify." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-[#1DB954] text-black hover:bg-[#1ed760]", onClick: reconnect, children: "Dar permiso en Spotify" })
    ] }) : album === void 0 && !error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Buscando el álbum en Spotify…" }) : saved ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center justify-center gap-1 text-sm font-bold text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
        album ? "Ya está en tu biblioteca de Spotify" : "Pre-guardado: lo vas a tener apenas salga"
      ] }),
      album?.url && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: album.url, target: "_blank", rel: "noreferrer", className: "block text-xs font-bold text-muted-foreground underline-offset-2 hover:underline", children: "Abrir en Spotify" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: onDone, children: "Sumar mis puntos" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-[#1DB954] text-black hover:bg-[#1ed760]", disabled: working, onClick: () => void save(), children: working ? "Guardando…" : album ? "Guardar en mi Spotify" : "Pre-guardar en Spotify" })
    ] })
  ] });
}
function ScanSim({ busy, onDone }) {
  const spots = ["Plaza Serrano", "Honduras y Thames", "Gurruchaga y El Salvador"];
  const [found, setFound] = reactExports.useState(0);
  const [scanning, setScanning] = reactExports.useState(false);
  function scan() {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setFound((n) => n + 1);
      toast.success(`QR detectado en ${spots[found]}`);
    }, 1800);
  }
  const done = found >= spots.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl bg-black", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: found % 2 ? stencilWall.url : PHOTOS.estadio, alt: "Vista de la cámara", className: "h-full w-full object-cover opacity-80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-8 rounded-xl border-2 border-white/80" }),
      scanning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-8 top-8 h-0.5 animate-[scan_1.8s_ease-in-out_infinite] bg-primary shadow-[0_0_12px_var(--primary)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute inset-x-0 bottom-2 text-center text-xs font-bold text-white", children: done ? "¡Encontraste los 3 afiches!" : scanning ? "Buscando código…" : "Apuntá al QR del afiche" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: spots.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `grid h-6 w-6 place-items-center rounded-full border text-[11px] ${i < found ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`, children: i < found ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }) : i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: i < found ? "font-bold" : "text-muted-foreground", children: s })
    ] }, s)) }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: onDone, children: "Sumar mis puntos" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full", disabled: scanning, onClick: scan, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScanLine, {}),
      " ",
      scanning ? "Escaneando…" : `Escanear afiche ${found + 1}`
    ] })
  ] });
}
function ArSim({ busy, onDone }) {
  const [stage, setStage] = reactExports.useState("idle");
  reactExports.useEffect(() => {
    if (stage === "camera") {
      const t = setTimeout(() => setStage("hologram"), 2200);
      return () => clearTimeout(t);
    }
  }, [stage]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl bg-black", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: PHOTOS.rain, alt: "Vista de la cámara", className: `h-full w-full object-cover transition-opacity ${stage === "idle" ? "opacity-40" : "opacity-90"}` }),
      (stage === "hologram" || stage === "captured") && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: logo.url, alt: "Holograma del drop", className: "absolute left-1/2 top-[18%] w-2/3 -translate-x-1/2 animate-pulse" }),
      stage === "captured" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 animate-[flash_0.5s_ease-out] bg-white/0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute inset-x-0 bottom-2 text-center text-xs font-bold text-white", children: stage === "idle" ? "Obelisco · 20:30 hs" : stage === "camera" ? "Apuntá al cielo…" : stage === "hologram" ? "¡Apareció el holograma!" : "Captura guardada en tu Pasaporte" })
    ] }),
    stage === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full", onClick: () => setStage("camera"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, {}),
      " Abrir cámara"
    ] }),
    stage === "camera" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: true, children: "Buscando el holograma…" }),
    stage === "hologram" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full", onClick: () => setStage("captured"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, {}),
      " Capturar"
    ] }),
    stage === "captured" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", disabled: busy, onClick: onDone, children: "Sumar mis puntos" })
  ] });
}
const dailyTemplates = [
  {
    icon: Headphones,
    tag: "Streaming",
    title: "Escuchá 'Fanático' 3 veces",
    desc: "Escuchalo completo 3 veces y sumá puntos todos los días",
    pts: 120,
    progress: 66,
    cover: fanaticoSingle.url,
    cta: "Abrir Spotify",
    game: "stream",
    detail: {
      intro: "Cada reproducción completa del single cuenta. La app valida los plays a través de tu cuenta conectada, así que no hace falta que subas nada.",
      steps: [
        "Conectá tu cuenta de Spotify desde la misión",
        "Reproducí 'Fanático' completo (mínimo 30 segundos)",
        "Volvé a la app: el contador se actualiza solo"
      ],
      duration: "Se reinicia cada 24 hs",
      players: "18.420 fans jugando hoy",
      reward: "120 pts + fragmento de audio del Director's Cut",
      tip: "Escuchar en horario del drop (20:30) duplica los puntos."
    }
  },
  {
    icon: Puzzle,
    tag: "Trivia",
    title: "¿En qué año debutó LALI?",
    desc: "5 preguntas del LALIVERSE. Solo para verdaderos fans.",
    pts: 150,
    cover: PHOTOS.news,
    cta: "Jugar ahora",
    game: "trivia",
    detail: {
      intro: "Cinco preguntas de opción múltiple sobre la carrera, las letras y los easter eggs del nuevo álbum. Tenés 20 segundos por pregunta.",
      steps: [
        "Respondé las 5 preguntas contra reloj",
        "Cada acierto suma 30 pts; los errores no restan",
        "Con 5/5 desbloqueás una pregunta bonus secreta"
      ],
      duration: "≈ 2 minutos · 1 intento por día",
      players: "9.877 fans ya la jugaron",
      reward: "Hasta 150 pts + sticker 'Fan Nivel Experto'",
      tip: "Repasá el feed de Comunidad: ahí se filtran pistas."
    }
  },
  {
    icon: Music,
    tag: "Rompecabezas",
    title: "Ordená el fragmento",
    desc: "4 fragmentos de un track inédito. ¿Podés armarlo?",
    pts: 200,
    cover: laliCover.url,
    cta: "Empezar",
    game: "order",
    detail: {
      intro: "Cuatro fragmentos desordenados de un track inédito. Si los ordenás bien, escuchás el preview completo antes que nadie.",
      steps: [
        "Escuchá los 4 clips las veces que quieras",
        "Arrastralos hasta armar la secuencia correcta",
        "Confirmá: tenés 3 intentos antes de perder puntos"
      ],
      duration: "Sin límite de tiempo · 3 intentos",
      players: "4.102 fans lo resolvieron",
      reward: "200 pts + preview exclusivo de 45 segundos",
      tip: "Usá auriculares: el orden se nota en cómo cierra cada beat."
    }
  }
];
const phygitalTemplates = [
  {
    icon: MapPin,
    tag: "QR en la calle",
    title: "Caza en Palermo",
    desc: "3 afiches escondidos entre Plaza Serrano y Thames",
    pts: 500,
    cover: PHOTOS.estadio,
    cta: "Escanear QR",
    game: "scan",
    detail: {
      intro: "Tres afiches con QR pegados en la calle. El mapa te muestra un radio aproximado, no la ubicación exacta: hay que caminar y mirar.",
      steps: [
        "Activá la ubicación para ver los radios en el Mapa",
        "Encontrá el afiche y escaneá su QR desde la app",
        "Sacale una foto y compartila en Comunidad (+50 pts extra)"
      ],
      duration: "Disponible 72 hs o hasta agotar cupos",
      players: "Quedan 240 de 900 escaneos",
      reward: "500 pts + entrada al sorteo de 20 lugares VIP",
      tip: "Los primeros 50 en escanear suman un multiplicador x2."
    }
  },
  {
    icon: Camera,
    tag: "Realidad aumentada",
    title: "Holograma en el cielo",
    desc: "Apuntá tu cámara al Obelisco a las 20:30 hs",
    pts: 350,
    cover: PHOTOS.rain,
    cta: "Abrir cámara",
    game: "ar",
    detail: {
      intro: "Una activación de realidad aumentada geolocalizada: a la hora exacta aparece el holograma con el arte del álbum sobre el Obelisco.",
      steps: [
        "Llegá a la zona del Obelisco antes de las 20:30",
        "Abrí la cámara desde la app y apuntá al cielo",
        "Grabá el clip y publicalo con el hashtag del drop"
      ],
      duration: "Ventana única: 20:30 a 21:00 hs",
      players: "Evento en vivo · 1 sola vez",
      reward: "350 pts + filtro AR permanente en tu Pasaporte",
      tip: "Si no estás en CABA, hay una versión remota a las 21:15."
    }
  }
];
function MisionesView() {
  const [selected, setSelected] = reactExports.useState(null);
  const { state, mode } = useDropAuth();
  const drop = useCurrentDrop();
  const isLali = drop.id === "lali";
  const archived = drop.status === "archived";
  const ids = ["lali-stream", "lali-trivia", "lali-order", "lali-qr", "lali-ar"];
  const templates = [...dailyTemplates, ...phygitalTemplates];
  const missions = templates.map((m, i) => {
    const configured = state.missions.find((x) => x.id === ids[i]);
    const verified = configured ? configured.status === "verified" : mode === "guest";
    const guestPractice = mode === "guest" && m.game === "trivia";
    return { ...m, id: ids[i], title: configured?.title ?? m.title, verified, campaignPts: configured?.campaign_reward ?? 0, pts: verified ? configured?.general_reward ?? m.pts : 0, progress: void 0, cta: guestPractice ? "Jugar de práctica" : verified ? "Jugar ahora" : "Ver experiencia", detail: verified && m.game !== "trivia" ? { ...m.detail, reward: configured ? `${configured.campaign_reward} pts de ${drop.artist} + ${configured.general_reward} puntos generales DROP` : m.detail.reward } : { ...m.detail, intro: guestPractice ? "Trivia de práctica para invitados. Sin puntos ni participación en el ranking." : verified ? "Respondé preguntas propias de DROP. Cada respuesta se valida y el intento queda guardado en tu cuenta." : "Experiencia demostrativa o pendiente. No verifica actividades ni acredita puntos.", steps: guestPractice ? ["Respondé las preguntas de práctica", "Tu resultado es temporal y no acredita puntos"] : verified ? ["Respondé las preguntas", "Un intento por día; 20 segundos por pregunta", "Tu resultado se guarda al finalizar"] : ["Explorá la experiencia sin acreditación de puntos"], duration: guestPractice ? "Práctica libre" : verified ? "1 intento por día · horario de Buenos Aires" : "Pendiente de validación", players: verified ? "Participación registrada en tu cuenta" : "Demostración", reward: verified ? `Hasta ${configured?.campaign_reward} pts de ${drop.artist} + ${configured?.general_reward} puntos generales DROP` : "Sin recompensas acreditables", tip: verified ? "El canje de puntos generales no modifica tu ranking." : "La validación real todavía no está disponible." } };
  });
  const extra = state.missions.filter((m) => !ids.includes(m.id) && m.campaign_id === drop.id).map((m) => extraMission(m, drop, isLali));
  extra.sort((a, b) => Number(b.id.endsWith("-presave")) - Number(a.id.endsWith("-presave")));
  const daily = isLali ? [...extra.filter((m) => m.id.endsWith("-presave")), ...missions.slice(0, 3), ...extra.filter((m) => !m.id.endsWith("-presave"))] : extra;
  const phygital = isLali ? missions.slice(3) : [];
  const earned = {};
  for (const m of [...daily, ...phygital]) {
    const a = state.attempts.find((a2) => a2.mission_id === m.id && a2.status === "completed" && (state.missions.find((x) => x.id === m.id)?.repeat_period !== "daily" || a2.period_key === new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(/* @__PURE__ */ new Date())));
    if (a) earned[m.title] = a.general_award;
  }
  const streak = computeStreak(state.attempts.filter((a) => a.status === "completed").map((a) => a.period_key));
  const total = state.movements.filter((m) => m.evidence_type === "drop_verified" && m.campaign_id === drop.id).reduce((sum, m) => sum + (m.campaign_delta ?? 0), 0);
  const all = [...daily, ...phygital];
  const playing = new Set(state.attempts.filter((a) => a.status !== "completed").map((a) => a.mission_id));
  const statusOf = (m) => archived ? "finalizada" : m.title in earned ? "completada" : m.id && playing.has(m.id) ? "en_progreso" : "disponible";
  const open = !archived && drop.status !== "upcoming";
  const featured = open ? all.find((m) => m.id && isDailyRotation(m.id) && statusOf(m) !== "completada") ?? all.find((m) => statusOf(m) !== "completada" && m.game !== "scan" && m.game !== "ar") : void 0;
  const rest = all.filter((m) => m !== featured);
  const games = rest.filter((m) => m.game === "trivia" || m.game === "order" || m.game === "clue");
  const music = rest.filter((m) => m.game === "stream");
  const world = rest.filter((m) => m.game === "scan" || m.game === "ar");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 px-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black", children: "Misiones" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: archived ? `Las misiones que formaron parte de ${drop.title}.` : `Jugá, sumá puntos de ${drop.artist} y escalá el ranking.` })
    ] }),
    archived && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-2xl border border-border bg-card p-3 text-xs text-muted-foreground", children: "📼 Este drop finalizó. Podés ver sus misiones y tus resultados, pero ya no suman puntos." }),
    drop.status === "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-2xl border border-border bg-card p-3 text-xs text-muted-foreground", children: "⏳ Este drop todavía no empezó. Las misiones se habilitan cuando abra." }),
    mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Modo invitado · jugá de práctica; creá una cuenta para sumar al ranking." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "rounded-3xl p-4 text-primary-foreground",
        style: { backgroundImage: "var(--gradient-drop)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-semibold uppercase tracking-widest opacity-80", children: [
                "Puntos de ",
                drop.artist
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: total }),
                " pts"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-widest opacity-80", children: "Racha" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black", children: [
                "🔥 ",
                streak.count,
                " ",
                streak.count === 1 ? "día" : "días"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex gap-1.5", children: streak.week.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-2 w-full rounded-full ${d.done ? "bg-background" : "bg-background/25"}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold opacity-80", children: d.label })
          ] }, d.key)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs opacity-90", children: mode !== "user" ? "Con tu cuenta, cada día que completás una misión suma a tu racha." : streak.today ? "¡Racha al día! Volvé mañana para que no se corte." : streak.count > 0 ? "Completá una misión hoy para mantener la racha." : "Completá una misión hoy para empezar tu racha." })
        ]
      }
    ),
    all.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-2xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground", children: "Las misiones de este drop se anuncian pronto." }),
    featured && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: Sparkles, title: featured.id && isDailyRotation(featured.id) ? "Juego del día" : "Misión destacada", hint: featured.id && isDailyRotation(featured.id) ? "Cambia todos los días" : "Empezá por acá" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelected(featured), className: "relative block w-full overflow-hidden rounded-3xl border border-primary/50 text-left shadow-[var(--shadow-glow)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: featured.cover ?? drop.cover, alt: "", className: `${featured.id && isDailyRotation(featured.id) ? "h-64" : "h-56"} w-full object-cover` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-4 bottom-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { status: statusOf(featured) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[11px] font-black uppercase tracking-widest text-primary", children: featured.tag }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black leading-tight", children: featured.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 line-clamp-2 text-xs text-muted-foreground", children: featured.desc }),
          featured.id && isDailyRotation(featured.id) && /* @__PURE__ */ jsxRuntimeExports.jsx(RotationStrip, { missionId: featured.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-black text-primary", children: [
              "+",
              featured.campaignPts || featured.pts,
              " pts"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-xl px-4 py-2 text-sm font-black text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: statusOf(featured) === "en_progreso" ? "Continuar" : featured.cta })
          ] })
        ] })
      ] })
    ] }),
    games.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: Puzzle, title: "Juegos", hint: "Trivias, acertijos y rompecabezas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: games.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelected(m), className: "overflow-hidden rounded-2xl border border-border bg-card text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: m.cover ?? drop.cover, alt: "", className: "h-full w-full object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 top-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { status: statusOf(m), small: true }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-primary", children: m.tag }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "line-clamp-2 text-sm font-bold leading-snug", children: m.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs font-black text-primary", children: [
            "+",
            m.campaignPts || m.pts,
            " pts"
          ] })
        ] })
      ] }, m.title)) })
    ] }),
    music.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: Headphones, title: "Desafíos musicales", hint: "Escuchá y sumá" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: music.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(MissionCard, { m, status: statusOf(m), onOpen: () => setSelected(m) }, m.title)) })
    ] }),
    world.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: MapPin, title: "En el mundo real", hint: "Experiencias presenciales" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-3 overflow-x-auto px-5 pb-2", children: world.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelected(m), className: "relative h-64 w-56 shrink-0 overflow-hidden rounded-3xl border border-border text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: m.cover ?? drop.cover, alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { status: statusOf(m), small: true }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-3 bottom-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
            m.tag
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-black leading-tight", children: m.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 line-clamp-2 text-xs text-muted-foreground", children: m.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm font-black text-primary", children: [
            "+",
            m.campaignPts || m.pts,
            " pts"
          ] })
        ] })
      ] }, m.title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MissionDetail,
      {
        mission: selected,
        onClose: () => setSelected(null),
        earned: selected ? earned[selected.title] : void 0,
        locked: archived ? "Este drop finalizó: la misión ya no suma puntos." : drop.status === "upcoming" ? "Se habilita cuando abra el drop." : void 0,
        onEarn: () => {
        }
      }
    )
  ] });
}
const STATUS_TEXT = { disponible: "Disponible", en_progreso: "En progreso", completada: "✓ Completada", finalizada: "Finalizada" };
function StatusChip({ status, small = false }) {
  const cls = status === "completada" ? "bg-emerald-500/90 text-white" : status === "en_progreso" ? "bg-amber-400 text-black" : status === "finalizada" ? "bg-muted text-muted-foreground" : "bg-background/85 text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block rounded-full font-black uppercase tracking-wide ${small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"} ${cls}`, children: STATUS_TEXT[status] });
}
function SectionTitle({ icon: Icon, title, hint }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-end justify-between gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex items-center gap-2 text-xl font-black", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }),
      title
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: hint })
  ] });
}
function MissionCard({
  m,
  status,
  onOpen
}) {
  const done = status === "completada";
  const Icon = m.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "rounded-2xl border border-border bg-card p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      m.cover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          decoding: "async",
          src: m.cover,
          alt: m.title,
          loading: "lazy",
          className: "h-11 w-11 shrink-0 rounded-xl border border-border object-cover"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid h-11 w-11 shrink-0 place-items-center rounded-xl text-primary-foreground",
          style: { backgroundImage: "var(--gradient-drop)" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-wider text-primary", children: m.verified ? m.tag : "Próximamente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { status, small: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-bold", children: m.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: m.desc })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-black text-primary", children: [
          "+",
          m.campaignPts || m.pts
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase text-muted-foreground", children: "pts" })
      ] })
    ] }),
    typeof m.progress === "number" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full rounded-full",
        style: { width: `${m.progress}%`, backgroundImage: "var(--gradient-drop)" }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: onOpen,
        className: `mt-3 w-full rounded-xl border py-2 text-xs font-bold transition-colors ${done ? "border-primary/40 bg-primary/10 text-primary" : "border-primary/40 text-primary hover:bg-primary/10 active:bg-primary/20"}`,
        children: done ? "Ver resultado" : status === "en_progreso" ? "Continuar" : status === "finalizada" ? "Ver misión" : m.cta
      }
    )
  ] });
}
function MissionDetail({
  mission,
  onClose,
  earned,
  onEarn,
  locked
}) {
  const Icon = mission?.icon ?? Sparkles;
  const [mode, setMode] = reactExports.useState("detail");
  const [result, setResult] = reactExports.useState(0);
  const close = () => {
    onClose();
    setTimeout(() => {
      setMode("detail");
      setResult(0);
    }, 250);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open: !!mission, onOpenChange: (o) => !o && close(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerContent, { className: "max-h-[92vh]", children: mission && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { className: "text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        mission.cover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            loading: "lazy",
            decoding: "async",
            src: mission.cover,
            alt: mission.title,
            className: "h-12 w-12 shrink-0 rounded-2xl border border-border object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-wider text-primary", children: mission.verified ? mission.tag : "Próximamente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { className: "text-lg font-black leading-tight", children: mission.title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-black text-primary", children: [
            "+",
            mission.campaignPts || mission.pts
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase text-muted-foreground", children: "pts" })
        ] })
      ] }),
      mode === "detail" && /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { className: "mt-3 text-sm text-muted-foreground", children: mission.detail.intro })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 overflow-y-auto px-4 pb-8", children: [
      mode === "play" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        MissionGame,
        {
          kind: mission.game,
          missionId: mission.id ?? "",
          verified: mission.verified ?? false,
          onFinish: (pts) => {
            setResult(pts);
            onEarn(mission, pts);
            setMode("result");
          }
        },
        mission.title
      ),
      mode === "result" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mx-auto grid h-20 w-20 place-items-center rounded-full text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-9 w-9" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black animate-[pop_0.5s_ease-out]", children: result > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "+",
          /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: result }),
          " pts"
        ] }) : "Sin puntos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: result >= mission.pts ? "Resultado validado y guardado en tu cuenta." : result > 0 ? "Resultado validado y guardado en tu cuenta." : "Se te acabaron los intentos. Probá de nuevo mañana." }),
        result > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-primary/30 bg-primary/5 p-3 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-primary", children: "Recompensa" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm", children: mission.detail.reward })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: close,
            className: "w-full rounded-xl py-3 text-sm font-black text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: "Volver a misiones"
          }
        )
      ] }),
      mode === "detail" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        typeof mission.progress === "number" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tu progreso" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
              mission.progress,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full",
              style: {
                width: `${mission.progress}%`,
                backgroundImage: "var(--gradient-drop)"
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoTile, { icon: Clock, label: "Tiempo", value: mission.detail.duration }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoTile, { icon: Users, label: "Participación", value: mission.detail.players })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Cómo se juega" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2", children: mission.detail.steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-black text-primary-foreground",
                style: { backgroundImage: "var(--gradient-drop)" },
                children: i + 1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: s })
          ] }, s)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-primary/30 bg-primary/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-primary", children: "Recompensa" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm", children: mission.detail.reward })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs italic text-muted-foreground", children: [
          "💡 ",
          mission.detail.tip
        ] }),
        typeof earned === "number" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/40 bg-primary/10 py-3 text-center text-sm font-bold text-primary", children: [
          "Completaste esta misión · +",
          earned,
          " pts"
        ] }) : locked ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card py-3 text-center text-sm font-semibold text-muted-foreground", children: locked }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode("play"),
            className: "w-full rounded-xl py-3 text-sm font-black text-primary-foreground",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: mission.cta
          }
        )
      ] })
    ] })
  ] }) }) });
}
function InfoTile({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs font-semibold leading-snug", children: value })
  ] });
}
const BA_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });
const DAY_LABELS = ["D", "L", "M", "M", "J", "V", "S"];
function computeStreak(keys) {
  const days = new Set(keys.filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)));
  const keyAt = (offset) => BA_DAY.format(new Date(Date.now() - offset * 864e5));
  const today = days.has(keyAt(0));
  let count = 0;
  for (let i = today ? 0 : 1; days.has(keyAt(i)); i++) count++;
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = keyAt(6 - i);
    return { key, done: days.has(key), label: DAY_LABELS[(/* @__PURE__ */ new Date(`${key}T12:00:00`)).getDay()] };
  });
  return { count, today, week };
}
function CountUp({ to }) {
  const [value, setValue] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: value });
}
function RotationStrip({ missionId }) {
  const days = [0, 1, 2].map((offset) => ({ offset, format: formatOfDay(missionId, offset) }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1", children: days.map(({ offset, format }) => format && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wide ${offset === 0 ? "bg-primary text-primary-foreground" : "bg-background/70 text-muted-foreground"}`, children: [
    offset === 0 ? "Hoy" : offset === 1 ? "Mañana" : "Pasado",
    " ",
    FORMAT_INFO[format].icon,
    " ",
    FORMAT_INFO[format].short
  ] }, offset)) });
}
function extraMission(m, drop, isLali) {
  const base = dailyTemplates[1];
  const presave = m.id.endsWith("-presave");
  const reward = `${m.campaign_reward} pts de ${drop.artist} + ${m.general_reward} puntos generales DROP`;
  const common = { ...base, id: m.id, title: m.title, game: m.kind, verified: m.status === "verified", pts: m.general_reward, campaignPts: m.campaign_reward, progress: void 0, cta: m.status === "verified" ? "Jugar ahora" : "Ver experiencia", cover: isLali ? base.cover : drop.cover };
  const today = formatOfDay(m.id);
  if (today) {
    const info = FORMAT_INFO[today];
    return {
      ...common,
      icon: Sparkles,
      tag: `${info.icon} Hoy: ${info.name}`,
      desc: `${info.desc}${info.desc.endsWith("?") ? "" : "."} Mañana cambia el juego.`,
      detail: {
        intro: `Cada día hay un juego distinto: emoji-tema, verdadero o falso o completá el título. Hoy toca ${info.icon} ${info.name}.`,
        steps: ["Respondé antes de que se acabe el tiempo (15 s por pregunta)", "Cada acierto suma una parte de los puntos", "Volvé mañana: cambia el formato y las preguntas"],
        duration: "≈ 1 minuto · se renueva cada día",
        players: "Participación real",
        reward,
        tip: "Jugalo todos los días para sostener tu racha."
      }
    };
  }
  const order = m.kind === "order" ? ORDER_GAMES[m.id] : void 0;
  if (order) {
    return {
      ...common,
      icon: Music,
      tag: order.tag,
      desc: order.desc,
      cta: m.status === "verified" ? "Empezar" : common.cta,
      detail: {
        intro: `${order.desc}. Usá las flechas para mover cada pieza y confirmá cuando estés seguro.`,
        steps: ["Subí y bajá cada pieza con las flechas", "Confirmá el orden", `Tenés ${m.max_checks} intentos: cada error resta un poco de puntos`],
        duration: `Sin límite de tiempo · ${m.max_checks} intentos`,
        players: "Participación real",
        reward,
        tip: "Si dudás, empezá por las puntas: el primero y el último."
      }
    };
  }
  return {
    ...common,
    cover: presave ? drop.album : common.cover,
    tag: presave ? "Spotify · La que más suma" : m.kind === "clue" ? "Acertijo" : m.kind === "trivia" ? "Trivia" : base.tag,
    desc: presave ? drop.status === "upcoming" ? "Pre-guardalo y tenelo apenas salga" : "Guardalo en tu biblioteca de Spotify" : m.repeat_period === "daily" ? "Nueva ronda todos los días" : "Una sola vez por fan",
    detail: { ...base.detail, intro: "Actividad propia de DROP.", reward, players: "Participación real", tip: "El resultado se valida en tu cuenta." }
  };
}
function RankingView() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(LiveRanking, {});
}
function LiveRanking() {
  const { mode, revision, profile } = useDropAuth();
  const dropId = useCurrentDropId();
  const drop = useCurrentDrop();
  const fetchRanking = useServerFn(getRanking);
  const follow = useServerFn(followFan);
  const [scope, setScope] = reactExports.useState("Global");
  const [data, setData] = reactExports.useState(null);
  const [fan, setFan] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  async function load() {
    setLoading(true);
    setError("");
    try {
      if (mode === "user") {
        setData(await fetchRanking({ data: { campaign: dropId, scope } }));
      } else {
        const { data: pub, error: e } = await supabase.rpc("drop_public_ranking", { p_campaign: dropId });
        if (e) throw new Error("No pudimos cargar el ranking");
        setData(pub);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos cargar el ranking");
    } finally {
      setLoading(false);
    }
  }
  reactExports.useEffect(() => {
    if (mode === "user" || scope === "Global") void load();
    else setData(null);
  }, [mode, scope, dropId, revision]);
  const archived = drop.status === "archived";
  const rows = data?.rows ?? [];
  const podium = [rows[1], rows[0], rows[2]].map((f, i) => f && { f, place: [2, 1, 3][i] });
  const me = data?.me ?? null;
  const meInList = !!me && rows.slice(3).some((r) => r.id === me.id);
  const prize = drop.prizes?.[0];
  const pts = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const avatar = (f) => f.avatar_url || avatarFor(f.display_name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative -mx-5 -mt-2 overflow-hidden px-5 pb-1 pt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: drop.rankingHero ?? drop.hero, alt: "", decoding: "async", className: "absolute inset-0 h-full w-full object-cover object-[center_30%]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { backgroundImage: "linear-gradient(to bottom, transparent 0%, color-mix(in oklab, var(--background) 45%, transparent) 45%, var(--background) 100%)" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/15 mix-blend-color" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-black uppercase tracking-[0.14em] text-primary", children: [
          drop.title,
          " · Ranking"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl leading-none", children: archived ? "Ranking final" : drop.fandom ? `Ranking de ${drop.fandom}` : "Ranking" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: archived ? `Así terminó ${drop.title}. Ya no se suman puntos.` : `Puntos de ${drop.artist} · los canjes no cambian tu posición.` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex gap-2", children: ["Semanal", "Global", "Amigos"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setScope(s), className: "flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-bold transition-colors " + (scope === s ? "text-primary-foreground" : "border border-border text-muted-foreground active:bg-muted"), style: scope === s ? { backgroundImage: "var(--gradient-drop)" } : void 0, children: [
      s === "Amigos" && /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
      s === "Semanal" ? "Esta semana" : s === "Global" ? "General" : s
    ] }, s)) }),
    scope === "Semanal" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Desde el lunes · horario de Buenos Aires" }),
    mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground", children: "Estás viendo el ranking como invitado. Creá una cuenta para aparecer acá y seguir a otros fans." }),
    mode !== "user" && scope !== "Global" ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-6 text-sm text-muted-foreground", children: "Ingresá con tu cuenta para ver tus amigos y el ranking semanal." }) : loading && !data ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-6 text-sm", children: "Cargando ranking…" }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", className: "py-6 text-sm", children: [
      error,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: load, variant: "outline", size: "sm", children: "Reintentar" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid grid-cols-3 items-end gap-2.5", children: podium.map((p, i) => p ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setFan(p.f), className: "flex min-w-0 flex-col items-center text-center transition-transform active:scale-95", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: avatar(p.f), alt: p.f.display_name, className: "rounded-full border-2 object-cover " + (p.place === 1 ? "h-[76px] w-[76px] border-primary shadow-[var(--shadow-glow)]" : "h-[60px] w-[60px] border-border") }),
          p.place === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "absolute -top-5 left-1/2 h-6 w-6 -translate-x-1/2 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 text-[11px] font-black text-primary-foreground", children: p.place })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-3 w-full truncate text-[13px] font-bold", children: p.f.display_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          pts(p.f.score),
          " pts"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display mt-2 grid w-full place-items-center rounded-t-xl text-2xl text-primary " + (p.place === 1 ? "h-16" : p.place === 2 ? "h-11" : "h-8"), style: { backgroundImage: "linear-gradient(to bottom, color-mix(in oklab, var(--primary) 28%, transparent), color-mix(in oklab, var(--primary) 4%, transparent))" }, children: p.place })
      ] }, p.f.id) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, i)) }),
      rows.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-2xl border border-border bg-card", children: rows.slice(3).map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setFan(f), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors active:bg-muted " + (i > 0 ? "border-t border-border/60 " : "") + (me && f.id === me.id ? "bg-primary/10" : ""), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 font-bold text-muted-foreground", children: f.rank }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: avatar(f), alt: "", className: "h-8 w-8 rounded-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-semibold", children: [
          f.display_name,
          me && f.id === me.id && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-primary", children: "· Vos" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-black", children: pts(f.score) })
      ] }, f.id)) }),
      me && !meInList && me.rank > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setFan(me), className: "mt-2.5 flex w-full items-center gap-3 rounded-2xl border border-primary bg-primary/15 px-4 py-2.5 text-left text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 font-bold text-primary", children: me.rank }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: avatar(me), alt: "", className: "h-8 w-8 rounded-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 truncate font-semibold", children: [
          "Vos · ",
          me.display_name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-black", children: pts(me.score) })
      ] }),
      me && drop.status === "active" && (() => {
        const above = rows.filter((r) => r.score > me.score).at(-1);
        return above ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground", children: [
          "Te faltan ",
          pts(above.score - me.score + 1),
          " pts para pasar a ",
          above.display_name,
          " (#",
          above.rank,
          "). Completá misiones para subir."
        ] }) : null;
      })(),
      data && !me && mode === "user" && drop.status === "active" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground", children: "Todavía no sumaste puntos en este drop. Completá tu primera misión para aparecer en el ranking." }),
      scope === "Amigos" && rows.length === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Todavía no seguís participantes de esta campaña." }),
      prize && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 rounded-2xl p-3 text-xs leading-snug", style: { backgroundImage: "var(--gradient-drop-soft)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: drop.album, alt: "", className: "h-11 w-11 shrink-0 rounded-lg object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[13px] font-bold", children: [
            "Top ",
            prize.top,
            ": ",
            prize.label
          ] }),
          drop.prizes.slice(1).map((p) => `Top ${p.top}: ${p.label}`).join(" · ")
        ] })
      ] }),
      prize && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-[11px] text-muted-foreground", children: [
        "A igual puntaje, queda arriba quien llegó primero. ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/terminos#desempate", className: "underline", children: "Ver reglas" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open: !!fan, onOpenChange: (o) => {
      if (!o) setFan(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { children: fan?.display_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerDescription, { children: [
          "#",
          fan?.rank,
          " · ",
          fan?.score,
          " pts de campaña"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 px-4 pb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
          fan?.missions,
          " misiones completadas"
        ] }),
        fan && fan.id !== profile.id && mode === "user" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full", onClick: async () => {
          try {
            await follow({ data: { id: fan.id, follow: !fan.following } });
            setFan({ ...fan, following: !fan.following });
            await load();
          } catch (e) {
            toast.error(e instanceof Error ? e.message : "No pudimos guardar");
          }
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
          fan.following ? "Dejar de seguir" : "Seguir fan"
        ] })
      ] })
    ] }) })
  ] });
}
const abChicos = "/assets/airbag-chicos-CkljF10d.webp";
const abGuitarraRoja = "/assets/airbag-guitarra-roja-KUgOzPR7.webp";
const abBesoEscenario = "/assets/airbag-beso-escenario-Dx2EQyoh.webp";
const abGorraRoja = "/assets/airbag-gorra-roja-DvzV9EC4.webp";
const abBufanda = "/assets/airbag-bufanda-B2yp0glv.webp";
const abPeloElectrico = "/assets/airbag-pelo-electrico-Dnlj0pkY.webp";
const abSelfieDos = "/assets/airbag-selfie-dos-DxCnkB0x.webp";
const abGrito = "/assets/airbag-grito-DvzgLjr2.webp";
const abLunaPark = "/assets/airbag-luna-park-BNjc2WeY.webp";
const abCalaverasJuntas = "/assets/airbag-calaveras-juntas-Brcyau_k.webp";
const abBynGibson = "/assets/airbag-byn-gibson-BubNJvnG.webp";
const abSillon = "/assets/airbag-sillon-CEhyCZ_i.webp";
const abAbrazoGuitarra = "/assets/airbag-abrazo-guitarra-DPUxmqgv.webp";
const abEscenarioTrio = "/assets/airbag-escenario-trio-cu-mZo_l.webp";
const abSelfieTrio = "/assets/airbag-selfie-trio-BHIEfqGc.webp";
const adelaLengua = "/assets/adela-lengua-8rUArssC.webp";
const adelaEstrellas = "/assets/adela-estrellas-SK7uR--H.webp";
const adelaAuto = "/assets/adela-auto-BbGs7fuS.webp";
const adelaEscenario = "/assets/adela-escenario-DxTXmBLs.webp";
const adelaGrito = "/assets/adela-grito-BDWR7Oos.webp";
const pcLaboratorio = "/assets/pc-laboratorio-D6u181IL.webp";
const pcCaras = "/assets/pc-caras-D_ZMDhEr.webp";
const pcGlobosSilla = "/assets/pc-globos-silla-B4ulUVCe.webp";
const pcGlobosVuelo = "/assets/pc-globos-vuelo-DgCOqIcH.webp";
const dlRosas = "/assets/dillom-rosas-DwG6f-tq.webp";
const dlMilanesa = "/assets/dillom-milanesa-CJu-5Xc3.webp";
const dlBano = "/assets/dillom-bano-nEfTEd3K.webp";
const dlGato = "/assets/dillom-gato-DWUfdJJY.webp";
const dlFisheye = "/assets/dillom-fisheye-azCsHjKg.webp";
const dlConLali = "/assets/dillom-con-lali-CX5gKC3N.webp";
const dlBoca = "/assets/dillom-boca-DG12utm6.webp";
const dlEscenarioAgachado = "/assets/dillom-escenario-agachado-Dk4U5ShD.webp";
const dlCamisaCadenas = "/assets/dillom-camisa-cadenas-Oatb3StD.webp";
const dlGorroBackstage = "/assets/dillom-gorro-backstage-DhV-bXon.webp";
const dlEscenarioRojo = "/assets/dillom-escenario-rojo-DvvkZ2nh.webp";
const dlConejo = "/assets/dillom-conejo-B7t1cYCY.webp";
const dlRollingStone = "/assets/dillom-rolling-stone-Byakihdd.webp";
const dlRetrato = "/assets/dillom-retrato-BSLQPMil.webp";
const dlFiestaAnteojos = "/assets/dillom-fiesta-anteojos-DY4JfMhJ.webp";
const dlFiestaRayas = "/assets/dillom-fiesta-rayas-BGH80FX-.webp";
const arArgentina = "/assets/arjona-argentina-CUVZtjlJ.webp";
const arGorroRosa = "/assets/arjona-gorro-rosa-BiDwrE-i.webp";
const arCamisaBlanca = "/assets/arjona-camisa-blanca-D5JfXM9G.webp";
const arRetrato = "/assets/arjona-retrato-CH3c4qmO.webp";
const arSonrisa = "/assets/arjona-sonrisa-DLxzLI5B.webp";
const arVelas = "/assets/arjona-velas-Da0PCsST.webp";
const arCalleBn = "/assets/arjona-calle-bn-DBEBbvIy.webp";
const arLentes = "/assets/arjona-lentes-nIjR4B7o.webp";
const arLibro = "/assets/arjona-libro-ChZS-IZz.webp";
const arBrazos = "/assets/arjona-brazos-DL27nFmN.webp";
const arPieDeMicro = "/assets/arjona-pie-de-micro-BotlOqLl.webp";
const arGuitarraNegra = "/assets/arjona-guitarra-negra-ex1gbZEz.webp";
const arBancoTeatro = "/assets/arjona-banco-teatro-CztSe5NS.webp";
const arBlancoYNegro = "/assets/arjona-blanco-y-negro-DrAa0iga.webp";
const arBaul = "/assets/arjona-baul-DVYVZM5N.webp";
const arPayaso = "/assets/arjona-payaso-CTPskhp0.webp";
const feed = [
  {
    kind: "achievement",
    user: "lalilover",
    time: "hace 5 min",
    achievement: "desbloqueó el drop 'QR en Palermo'",
    pts: 500
  },
  {
    kind: "post",
    user: "no_atiendo",
    time: "hace 12 min",
    text: "El fragmento del día 3 tiene un sample re escondido 🤯 alguien más lo escuchó al revés?",
    likes: 412,
    comments: 88,
    image: fanaticoSingle.url
  },
  {
    kind: "post",
    user: "demonio.llama",
    time: "hace 40 min",
    text: "Encontré el stencil en la vereda de Thames 👀 escaneado y sumado",
    likes: 1204,
    comments: 210,
    image: stencilWall.url
  },
  {
    kind: "achievement",
    user: "motiveta",
    time: "hace 1 h",
    achievement: "entró al TOP 50 🎉",
    pts: 0
  },
  {
    kind: "post",
    user: "lalisters",
    time: "hace 2 h",
    text: "Cazamos el afiche de Recoleta con las chicas 💃🏻 subo el TikTok en un rato",
    likes: 891,
    comments: 173,
    image: laliAuto.url
  }
];
const groups = [
  { name: "Team CABA", members: 3104, img: laliLogo.url },
  { name: "LALIVERSE", members: 9412, img: simbolos33.url },
  { name: "Trivia diaria", members: 6187, img: laliCover.url }
];
const stickers = [
  { src: stickerNvaa.url, label: "No vayas a atender cuando el demonio llama" },
  { src: simbolos33.url, label: "Pentagrama 33" },
  { src: laliLogo.url, label: "LALI." },
  { src: laliCover.url, label: "Tapa del álbum" },
  { src: PHOTOS.saint, label: "Santa LALI" },
  { src: PHOTOS.childhood, label: "LALI de chiquita" },
  { src: PHOTOS.teen, label: "LALI retro" },
  { src: PHOTOS.veil, label: "LALI en vivo" }
];
const OTHER_FEEDS = {
  "arjona-seco": [
    { kind: "achievement", user: "vale.arjonista", time: "hace 6 min", achievement: "entró al TOP 60 y va por las entradas 🎟️", pts: 0 },
    { kind: "post", user: "marce.seco", time: "hace 20 min", text: "12 fechas en el Movistar Arena y yo quiero estar en las 12 😭 ¿quién más va a varias?", likes: 734, comments: 0, image: arBrazos },
    { kind: "post", user: "gabi.historias", time: "hace 1 h", text: "La tapa de Seco con la foto de chiquito es lo más lindo que hizo. Todo el disco suena a carta vieja ✉️", likes: 512, comments: 0, image: arjonaCover },
    { kind: "post", user: "lucho.trovador", time: "hace 3 h", text: "Voy por el meet & greet. Trivia diaria todos los días hasta el show 💪", likes: 289, comments: 0, image: arGuitarraNegra },
    { kind: "post", user: "sole.movistar", time: "hace 5 h", text: "Ya tengo armada la playlist para la previa del Seco Tour 🎶", likes: 198, comments: 0, image: arRetrato },
    { kind: "post", user: "cande.arjonista", time: "hace 6 h", text: "Con la camiseta argentina en el escenario 🇦🇷 Ese show no me lo olvido más", likes: 1204, comments: 0, image: arArgentina },
    { kind: "post", user: "fede.letras", time: "hace 7 h", text: "Versión acústica a la luz de las velas. Si hace algo así en el Movistar me muero 🕯️", likes: 876, comments: 0, image: arVelas },
    { kind: "post", user: "mica.historias", time: "hace 8 h", text: "Esa sonrisa cuando el público canta solo 🥹", likes: 643, comments: 0, image: arSonrisa },
    { kind: "post", user: "nico.trovador", time: "hace 9 h", text: "Sentado en el banco, la voz y nada más. Así se cuenta una historia 🎭", likes: 588, comments: 0, image: arBancoTeatro },
    { kind: "post", user: "lu.seco", time: "hace 10 h", text: "Modo lectura antes de escribir el próximo disco 📖☕", likes: 421, comments: 0, image: arLibro },
    { kind: "post", user: "romi.movistar", time: "hace 12 h", text: "Pantalla en blanco y negro y la guitarra negra. Estética Seco total 🖤", likes: 512, comments: 0, image: arBlancoYNegro },
    { kind: "post", user: "tincho.arjona", time: "hace 14 h", text: "El gorro rosa 💗 nadie más lo puede llevar así", likes: 367, comments: 0, image: arGorroRosa },
    { kind: "post", user: "pau.cartas", time: "hace 16 h", text: "Camisa blanca y micrófono: el combo de siempre que nunca falla 🎤", likes: 455, comments: 0, image: arCamisaBlanca },
    { kind: "post", user: "agus.fila", time: "hace 18 h", text: "Sentado en el baúl como en una vieja estación de tren 🚂 qué puesta", likes: 298, comments: 0, image: arBaul },
    { kind: "post", user: "dani.arjonista", time: "hace 1 d", text: "Foto en blanco y negro por la calle. Se le nota feliz 😄", likes: 712, comments: 0, image: arCalleBn },
    { kind: "post", user: "sofi.trivia", time: "hace 1 d", text: "Fondo de pantalla nuevo, gracias 😎", likes: 389, comments: 0, image: arLentes },
    { kind: "post", user: "joaco.seco", time: "hace 1 d", text: "El maquillaje de payaso fue de las cosas más locas que hizo en un show 🎩", likes: 534, comments: 0, image: arPayaso },
    { kind: "post", user: "flor.canciones", time: "hace 2 d", text: "Ese micrófono de pie y la camisa blanca. Clásico 🤍", likes: 276, comments: 0, image: arPieDeMicro }
  ],
  "adela-prima": [
    { kind: "achievement", user: "prima.sofi", time: "hace 5 min", achievement: "completó la trivia de PRIMA 5/5", pts: 200 },
    { kind: "post", user: "cande.fucsia", time: "hace 25 min", text: "Ya me teñí de fucsia para el Vorterix 💗 ¿quién más?", likes: 641, comments: 103, image: adelaLengua },
    { kind: "post", user: "juanma.lolla", time: "hace 1 h", text: "Sideshow de Lolla con PRIMA entero en vivo. No lo puedo creer ⭐", likes: 422, comments: 58, image: adelaEstrellas },
    { kind: "post", user: "ro.glitter", time: "hace 3 h", text: "Tutorial de la estrella de glitter para ir al show, lo subo hoy 🌟", likes: 318, comments: 77, image: adelaGlitter }
  ],
  "dillom-lnv": [
    { kind: "achievement", user: "rocio.violenta", time: "hace 8 min", achievement: "completó la trivia de La nueva violencia 5/5", pts: 200 },
    { kind: "post", user: "tomas.dllm", time: "hace 30 min", text: "La nueva violencia de punta a punta sin saltear nada. Dillom no erra 🩷🖤", likes: 534, comments: 87, image: dlEscenarioRojo },
    { kind: "post", user: "agus.gira", time: "hace 2 h", text: "¿Quién va a La gira violenta en Mendoza? Armemos grupo 🎤", likes: 211, comments: 64, image: dlGorroBackstage },
    { kind: "post", user: "lu.anteojos", time: "hace 4 h", text: "Ya tengo el traje y los anteojos para el show 🕶️", likes: 389, comments: 42, image: dlEscenarioAgachado },
    { kind: "post", user: "cami.violenta", time: "hace 5 h", text: "Camisa rota, cadenas y candado. La estética de esta era es otra cosa ⛓️", likes: 612, comments: 71, image: dlCamisaCadenas },
    { kind: "post", user: "dante.fan", time: "hace 6 h", text: "Dillom y LALI juntos en la fiesta, no estoy bien 😭", likes: 1480, comments: 203, image: dlConLali },
    { kind: "post", user: "pili.gatos", time: "hace 8 h", text: "Nadie habla de lo tierno que es con su gato 🐈", likes: 2210, comments: 156, image: dlGato },
    { kind: "post", user: "nico.retratos", time: "hace 10 h", text: "Backstage antes del show. Esa mirada dice todo.", likes: 498, comments: 33, image: dlRetrato },
    { kind: "post", user: "flor.rs", time: "hace 12 h", text: "Volví a ver la sesión de Rolling Stone. Los guantes de esqueleto 💀", likes: 743, comments: 58, image: dlRollingStone },
    { kind: "post", user: "joaco.xeneize", time: "hace 1 día", text: "Con la de Boca y una birra, el Dillom de siempre 💙💛", likes: 905, comments: 112, image: dlBoca },
    { kind: "post", user: "sofi.fisheye", time: "hace 1 día", text: "Esta foto con ojo de pez es mi fondo de pantalla desde hace meses", likes: 367, comments: 29, image: dlFisheye },
    { kind: "post", user: "mati.noche", time: "hace 2 días", text: "Fotos de la fiesta de lanzamiento. Qué noche 🖤", likes: 822, comments: 64, image: dlFiestaRayas },
    { kind: "post", user: "valen.ramos", time: "hace 2 días", text: "Throwback: el Dillom de las rosas 🌹", likes: 455, comments: 37, image: dlRosas },
    { kind: "post", user: "juli.after", time: "hace 3 días", text: "Anteojos negros hasta en el after 😎", likes: 318, comments: 21, image: dlFiestaAnteojos },
    { kind: "post", user: "ema.burbujas", time: "hace 4 días", text: ":3", likes: 1890, comments: 240, image: dlBano },
    { kind: "post", user: "mora.alfileres", time: "hace 5 días", text: "El gorro de conejo con alfileres y cruces. Ícono.", likes: 676, comments: 48, image: dlConejo },
    { kind: "post", user: "fan.de.dillom", time: "hace 2 min", text: "te quiero mucho dillom, toma 100 pesos", likes: 1312, comments: 0, pinned: true },
    { kind: "post", user: "mama.de.dillom", time: "hace 1 min", text: "mamaaaaa dillom quiere otra milanesa", likes: 2047, comments: 0, image: dlMilanesa, pinned: true }
  ],
  airbag: [
    { kind: "achievement", user: "sardelli.fan", time: "hace 12 min", achievement: "completó la trivia de El Club de la Pelea 5/5", pts: 200 },
    { kind: "post", user: "juli.rockea", time: "hace 45 min", text: "Anarquía en Buenos Aires en loop desde que salió. Primera regla del club: no hablar del club 🚬", likes: 287, comments: 36, image: abCalaverasJuntas },
    { kind: "post", user: "nacho.donto", time: "hace 2 h", text: "Verte de cerca para cerrar el disco es una locura. ¿Cuál es su favorito?", likes: 194, comments: 58, image: abGuitarraRoja },
    { kind: "post", user: "mica.airbag", time: "hace 5 h", text: "Ya tengo la entrada, nos vemos en el pogo 🤘", likes: 402, comments: 71, image: abEscenarioTrio },
    { kind: "post", user: "tincho.luna", time: "hace 6 h", text: "Los tres en la puerta del Luna Park. Historia pura 🖤", likes: 688, comments: 54, image: abLunaPark },
    { kind: "post", user: "romi.gibson", time: "hace 8 h", text: "El papelito cayendo y los tres riéndose. La mejor foto del show 🎸", likes: 941, comments: 87, image: abBynGibson },
    { kind: "post", user: "fede.rock", time: "hace 10 h", text: "Gorra roja y anteojos negros, el uniforme oficial 🧢", likes: 512, comments: 39, image: abGorraRoja },
    { kind: "post", user: "cande.pogo", time: "hace 12 h", text: "Así abrazados tocando. Se nota que son hermanos 🫂", likes: 1104, comments: 96, image: abAbrazoGuitarra },
    { kind: "post", user: "lu.club", time: "hace 1 día", text: "Que alguien me explique este pelo en pleno show ⚡", likes: 1520, comments: 211, image: abPeloElectrico },
    { kind: "post", user: "bruno.bajo", time: "hace 1 día", text: "Dejándolo todo en el escenario. Esa cara lo dice todo 😂", likes: 1310, comments: 178, image: abGrito },
    { kind: "post", user: "sofi.vintage", time: "hace 2 días", text: "Throwback a cuando eran unos nenes 🥹", likes: 2045, comments: 260, image: abChicos },
    { kind: "post", user: "maxi.sillon", time: "hace 2 días", text: "La sesión de fotos del disco está buenísima. Este sillón es todo", likes: 433, comments: 31, image: abSillon },
    { kind: "post", user: "agus.bufanda", time: "hace 3 días", text: "Me lo crucé en la terminal con esta bufanda gigante, el más humilde 🧣", likes: 876, comments: 102, image: abBufanda },
    { kind: "post", user: "pato.fan", time: "hace 4 días", text: "Los tres en el camarín, nada más que agregar", likes: 597, comments: 44, image: abSelfieTrio },
    { kind: "post", user: "vale.cejas", time: "hace 5 días", text: "Las caras de estos dos 😂😂", likes: 734, comments: 69, image: abSelfieDos },
    { kind: "post", user: "joaco.gira", time: "hace 6 días", text: "Ese momento de la noche en que se tiran besos con el público 💋", likes: 359, comments: 27, image: abBesoEscenario }
  ],
  dillom: [
    { kind: "achievement", user: "bauti.correa", time: "hace 2 semanas", achievement: "terminó #1 en el ranking final de Por cesárea", pts: 0 },
    { kind: "post", user: "ivoperalta", time: "hace 2 semanas", text: "El momento de los globos en el show no me lo olvido más 🎈🖤", likes: 1240, comments: 168, image: pcGlobosVuelo },
    { kind: "post", user: "facu.aguirre", time: "hace 3 semanas", text: "Sentado con los globos cantando… Por cesárea en vivo fue otra cosa.", likes: 876, comments: 94, image: pcGlobosSilla },
    { kind: "post", user: "meli.oscura", time: "hace 3 semanas", text: "La estética de esta era: laboratorio, frascos viejos y anteojos negros.", likes: 512, comments: 47, image: pcLaboratorio },
    { kind: "post", user: "santi.cesarea", time: "hace 4 semanas", text: "Escuché Por cesárea de punta a punta otra vez. Cada vez encuentro algo nuevo 🖤", likes: 312, comments: 41 }
  ],
  maria: [
    { kind: "achievement", user: "brenda.luna", time: "hace 3 semanas", achievement: "terminó #1 en el ranking final de Quimera", pts: 0 },
    { kind: "post", user: "cami.brava", time: "hace 3 semanas", text: "Qué drop hermoso fue Quimera 💙 gracias a todas las que jugaron conmigo", likes: 980, comments: 133 },
    { kind: "post", user: "male.figueroa", time: "hace 4 semanas", text: "Última trivia de Quimera completada. ¡Nos vemos en el próximo!", likes: 421, comments: 57 }
  ],
  tini: [
    { kind: "post", user: "tati.rojas", time: "hace 2 h", text: "¿Alguien más vio la cuenta regresiva? Algo se viene con TINI 👀", likes: 655, comments: 98 }
  ]
};
const OTHER_GROUPS = {
  "arjona-seco": [
    { name: "Arjonistas", members: 15230, img: arArgentina },
    { name: "Fila del Movistar", members: 4870, img: arSonrisa },
    { name: "Cartas de Seco", members: 3120, img: arLibro }
  ],
  "adela-prima": [
    { name: "Primas", members: 7340, img: adelaAuto },
    { name: "Fila Vorterix", members: 1980, img: adelaEscenario },
    { name: "Glitter y estrellas", members: 2760, img: adelaGrito }
  ],
  dillom: [
    { name: "Comunidad Dillom", members: 9870, img: pcGlobosSilla },
    { name: "Los globos", members: 4310, img: pcGlobosVuelo },
    { name: "Caras de cesárea", members: 2650, img: pcCaras }
  ],
  "dillom-lnv": [
    { name: "La gira violenta", members: 11240, img: dlEscenarioRojo },
    { name: "Trajes y anteojos", members: 3870, img: dlEscenarioAgachado },
    { name: "Los violentos", members: 6520, img: dlCamisaCadenas }
  ],
  airbag: [
    { name: "El Club", members: 8420, img: abEscenarioTrio },
    { name: "Pogo en primera fila", members: 2310, img: abGuitarraRoja },
    { name: "Calaveras", members: 3150, img: abCalaverasJuntas }
  ]
};
function ComunidadView() {
  const { profile, mode } = useDropAuth();
  const drop = useCurrentDrop();
  const isLali = drop.id === "lali";
  const isUser = mode === "user";
  const dropFeed = isLali ? feed : OTHER_FEEDS[drop.id] ?? [];
  const dropGroups = isLali ? groups : OTHER_GROUPS[drop.id] ?? [{ name: drop.fandom, members: 1200 + drop.id.length * 731, img: drop.cover }];
  const [joined, setJoined] = reactExports.useState(() => readLocal("drop-grupos", []));
  const postsKey = isLali ? "drop-mis-posts" : `drop-mis-posts-${drop.id}`;
  const [myPosts, setMyPosts] = reactExports.useState(() => readLocal(postsKey, []));
  const [draft, setDraft] = reactExports.useState("");
  const [sticker, setSticker] = reactExports.useState(null);
  const [posting, setPosting] = reactExports.useState(false);
  const [dbPosts, setDbPosts] = reactExports.useState([]);
  const [stats, setStats] = reactExports.useState({});
  const [openComments, setOpenComments] = reactExports.useState(null);
  const [fan, setFan] = reactExports.useState(null);
  reactExports.useEffect(() => writeLocal("drop-grupos", joined), [joined]);
  reactExports.useEffect(() => writeLocal(postsKey, myPosts.slice(0, 20)), [myPosts, postsKey]);
  const handle = (profile.username?.trim() || profile.display_name || "fan").replace(/^@/, "");
  const seedKey = (i) => `seed:${drop.id}:${i}`;
  async function loadFeed() {
    const keys = dropFeed.map((p, i) => p.kind === "post" ? seedKey(i) : null).filter(Boolean);
    const { data } = await sb.rpc("drop_feed", { p_campaign: drop.id, p_seed_keys: keys });
    if (!data) return;
    setDbPosts(data.posts ?? []);
    setStats(data.stats ?? {});
  }
  reactExports.useEffect(() => {
    void loadFeed();
  }, [drop.id, mode]);
  const cards = [
    ...myPosts.flatMap((p, i) => p.kind === "post" ? [{ key: `local:${i}`, user: p.user, time: p.time, text: p.text, image: p.image, avatar: p.avatar, likes: 0, comments: 0, liked: false, mine: true, local: true }] : []),
    ...dbPosts.map((p) => ({
      key: p.key,
      user: p.author,
      time: timeAgo(p.created_at),
      text: p.text,
      image: p.sticker ?? void 0,
      avatar: p.avatar,
      likes: p.likes,
      comments: p.comments,
      liked: p.liked,
      mine: p.mine,
      postId: p.id,
      fan: { id: p.user_id, name: p.author, avatar: p.avatar, following: p.following }
    })),
    ...dropFeed.map((p, i) => [p, i]).sort(([a, ia], [b, ib]) => {
      const pa = a.kind === "post" && !!a.pinned, pb = b.kind === "post" && !!b.pinned;
      return pa !== pb ? Number(pb) - Number(pa) : pa ? ib - ia : ia - ib;
    }).map(([p, i]) => {
      if (p.kind === "achievement") return p;
      const st = stats[seedKey(i)];
      return { key: seedKey(i), user: p.user, time: p.time, text: p.text, image: p.image, avatar: p.avatar, likes: p.likes + (st?.likes ?? 0), comments: st?.comments ?? 0, liked: !!st?.liked };
    })
  ];
  const patchCard = (key, f) => {
    if (key.startsWith("p:")) setDbPosts((ps) => ps.map((p) => p.key === key ? { ...p, ...f(p) } : p));
    else setStats((s) => ({ ...s, [key]: f(s[key] ?? { likes: 0, comments: 0, liked: false }) }));
  };
  async function toggleLike(c) {
    if (c.local) return;
    if (!isUser) {
      toast.message("Creá tu cuenta para dar like", { description: "Así tus likes y comentarios quedan guardados." });
      return;
    }
    const like = !c.liked;
    patchCard(c.key, (x) => ({ ...x, liked: like, likes: x.likes + (like ? 1 : -1) }));
    const q = like ? sb.from("post_likes").insert({ post_key: c.key }) : sb.from("post_likes").delete().eq("post_key", c.key).eq("user_id", profile.id);
    const { error } = await q;
    if (error) {
      patchCard(c.key, (x) => ({ ...x, liked: !like, likes: x.likes + (like ? -1 : 1) }));
      toast.error("No se pudo guardar el like");
    }
  }
  const publish = async () => {
    if (!draft.trim() && !sticker) {
      toast.error("Escribí algo o elegí un sticker");
      return;
    }
    if (!isUser) {
      setMyPosts((p) => [{ kind: "post", user: handle, time: "recién", text: draft.trim(), likes: 0, comments: 0, image: sticker ?? void 0, avatar: profile.avatar_url, mine: true }, ...p]);
      toast.success("Publicado en este teléfono", { description: "Creá tu cuenta para que lo vean todos los fans." });
    } else {
      setPosting(true);
      const { error } = await sb.from("community_posts").insert({ campaign_id: drop.id, text: draft.trim().slice(0, 500), sticker });
      setPosting(false);
      if (error) {
        toast.error("No se pudo publicar");
        return;
      }
      toast.success("Publicado en Comunidad");
      await loadFeed();
    }
    setDraft("");
    setSticker(null);
  };
  async function removePost(c) {
    if (c.local) {
      setMyPosts((p) => p.filter((_, i) => `local:${i}` !== c.key));
      return;
    }
    const { error } = await sb.from("community_posts").delete().eq("id", c.postId);
    if (error) {
      toast.error("No se pudo borrar");
      return;
    }
    toast.success("Posteo borrado");
    await loadFeed();
  }
  const sharePost = async (p) => {
    const text = `@${p.user} en DROP: ${p.text}`;
    const url2 = `${window.location.origin}/drop`;
    try {
      if (navigator.share) await navigator.share({ title: "DROP · Comunidad", text, url: url2 });
      else {
        await navigator.clipboard.writeText(`${text} ${url2}`);
        toast.success("Copiado para compartir");
      }
    } catch {
    }
  };
  const onFanChange = (f) => {
    setFan(f);
    setDbPosts((ps) => ps.map((p) => p.user_id === f.id ? { ...p, following: f.following } : p));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: drop.fandom }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black", children: "Comunidad" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: drop.status === "archived" ? `Lo que vivieron los fans de ${drop.artist} en ${drop.title}.` : `Lo que están compartiendo los fans de ${drop.artist}.` })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-6 rounded-2xl border border-border bg-card p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          rows: 2,
          maxLength: 500,
          placeholder: "Contá qué encontraste hoy…",
          className: "w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-2", children: [
        (isLali ? stickers : [{ src: drop.cover, label: drop.title }]).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setSticker(sticker === s.src ? null : s.src),
            className: `h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 ${sticker === s.src ? "border-primary" : "border-border"}`,
            "aria-label": `Sticker ${s.label}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: s.src, alt: s.label, className: "h-full w-full object-cover" })
          },
          s.label
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => void publish(),
            disabled: posting,
            className: "mt-1 flex w-full items-center justify-center gap-1 rounded-xl px-4 py-2.5 text-sm font-black text-primary-foreground disabled:opacity-60",
            style: { backgroundImage: "var(--gradient-drop)" },
            children: [
              posting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-3.5 w-3.5" }),
              " Publicar"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FanSearch, { onOpenFan: setFan }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground", children: "Grupos" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mb-6 grid gap-3 ${dropGroups.length >= 3 ? "grid-cols-3" : dropGroups.length === 2 ? "grid-cols-2" : "grid-cols-1"}`, children: dropGroups.map((g) => {
      const isIn = joined.includes(g.name);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => {
            setJoined((j) => isIn ? j.filter((n) => n !== g.name) : [...j, g.name]);
            toast[isIn ? "message" : "success"](
              isIn ? `Saliste de ${g.name}` : `Te uniste a ${g.name}`
            );
          },
          className: `min-w-0 rounded-2xl border p-3 text-left ${isIn ? "border-primary bg-primary/10" : "border-border bg-card"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                loading: "lazy",
                decoding: "async",
                src: g.img,
                alt: g.name,
                className: "mb-2 h-10 w-10 rounded-xl object-cover object-[center_20%]"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: g.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              (g.members + (isIn ? 1 : 0)).toLocaleString("es-AR"),
              " fans"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] font-bold text-primary", children: isIn ? "Unido ✓" : "Unirme" })
          ]
        },
        g.name
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground", children: "Actividad" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: cards.map(
      (p, i) => "kind" in p ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid h-10 w-10 shrink-0 place-items-center rounded-full text-primary-foreground",
                style: { backgroundImage: "var(--gradient-drop)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", children: [
                  "@",
                  p.user
                ] }),
                " ",
                p.achievement,
                p.pts > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 font-bold text-primary", children: [
                  "+",
                  p.pts,
                  " pts"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: p.time })
            ] })
          ]
        },
        `a${i}`
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "overflow-hidden rounded-2xl border border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-2 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => p.fan && !p.mine && setFan(p.fan),
                className: "flex min-w-0 flex-1 items-center gap-3 text-left",
                disabled: !p.fan || p.mine,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", decoding: "async", src: p.avatar || avatarFor(p.user), alt: `Foto de ${p.user}`, className: "h-10 w-10 shrink-0 rounded-full object-cover" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-sm font-semibold", children: p.fan ? p.user : `@${p.user}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[11px] text-muted-foreground", children: [
                      p.time,
                      p.local ? " · solo en este teléfono" : ""
                    ] })
                  ] })
                ]
              }
            ),
            p.fan && !p.mine && isUser && /* @__PURE__ */ jsxRuntimeExports.jsx(FollowButton, { small: true, fan: p.fan, onChange: (following) => onFanChange({ ...p.fan, following }) })
          ] }),
          p.text && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-wrap break-words text-sm leading-relaxed", children: p.text })
        ] }),
        p.image && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            decoding: "async",
            src: p.image,
            alt: `Publicación de ${p.user}`,
            loading: "lazy",
            className: p.fan || p.local ? "mx-4 mb-1 h-32 w-32 rounded-xl object-cover" : "max-h-[30rem] w-full object-cover object-[center_22%]"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "flex items-center justify-between p-4 pt-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => void toggleLike(p),
                disabled: p.local,
                "aria-label": p.liked ? "Quitar me gusta" : "Me gusta",
                className: `flex items-center gap-1 ${p.liked ? "text-primary" : ""}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `h-4 w-4 ${p.liked ? "fill-current" : ""}` }),
                  " ",
                  p.likes
                ]
              }
            ),
            !p.local && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenComments(p), "aria-label": "Comentarios", className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
              " ",
              p.comments
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            p.mine && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void removePost(p), "aria-label": "Borrar posteo", className: "flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void sharePost(p), className: "flex items-center gap-1 font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
              " Compartir"
            ] })
          ] })
        ] })
      ] }, p.key)
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CommentsDrawer,
      {
        postKey: openComments?.key ?? null,
        title: openComments ? `${openComments.user}: ${openComments.text}` : "",
        onClose: () => setOpenComments(null),
        onCountChange: (key, d) => patchCard(key, (x) => ({ ...x, comments: Math.max(0, x.comments + d) })),
        onOpenFan: (f) => {
          setOpenComments(null);
          setFan(f);
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FanDrawer, { fan, onClose: () => setFan(null), onChange: onFanChange })
  ] });
}
function readLocal(key, fallback) {
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
function DropThemeStyles() {
  const content = useDropContent();
  const css = content.filter((c) => hasCustomTheme(c.theme)).map((c) => themeCss(c.campaign_id, c.theme)).join("\n");
  return css ? /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: css }) : null;
}
function DropUniverse() {
  const {
    tab: searchTab,
    d
  } = Route$b.useSearch();
  const tab = searchTab ?? "inicio";
  const drop = useCurrentDrop();
  const {
    mode,
    saveProfile
  } = useDropAuth();
  const navigate = useNavigate();
  const goTab = (t) => {
    void navigate({
      to: "/drop",
      search: {
        d: drop.id,
        tab: t
      }
    });
  };
  reactExports.useEffect(() => {
    document.documentElement.dataset.drop = drop.id;
    return () => {
      delete document.documentElement.dataset.drop;
    };
  }, [drop.id]);
  reactExports.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    });
  }, [tab, d]);
  reactExports.useEffect(() => {
    if (mode === "user") void saveProfile({
      active_drop: drop.id
    });
  }, [drop.id, mode]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(MobileShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DropThemeStyles, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopBar, { back: "Drops", avatar: drop.cover, title: `${drop.artist} · ${drop.title}`, onOpenProfile: () => void navigate({
      to: "/mi-drop"
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "pt-2", children: [
      tab === "inicio" && /* @__PURE__ */ jsxRuntimeExports.jsx(DropHome, { drop, onGo: goTab }),
      tab === "misiones" && /* @__PURE__ */ jsxRuntimeExports.jsx(MisionesView, {}),
      tab === "ranking" && /* @__PURE__ */ jsxRuntimeExports.jsx(RankingView, {}),
      tab === "comunidad" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComunidadView, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DropNav, { tab, onChange: goTab })
  ] });
}
export {
  DropUniverse as component
};
