import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { c as createRouter, b as createRootRouteWithContext, d as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, O as Outlet, a as useRouter, L as Link, u as useRouterState } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { A as AuthProvider } from "./AuthProvider-CNZ_7XW5.mjs";
import { s as supabase } from "./client-B2itNBhI.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { P as Pause, a as Play, S as SkipForward, X, H as House, T as Target, b as Trophy, U as Users } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";

import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";

import "./server-CdwJnUpu.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";

import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "./auth-middleware-BQ9yjuoj.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const appCss = "/assets/styles-BI6xUBZS.css";
const PlayerContext = reactExports.createContext(null);
function MusicPlayerProvider({ children }) {
  const audio = reactExports.useRef(null);
  const [queue, setQueue] = reactExports.useState([]);
  const [current, setCurrent] = reactExports.useState(null);
  const [playing, setPlaying] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const start = reactExports.useCallback((track) => {
    if (!audio.current) audio.current = new Audio();
    const el = audio.current;
    el.src = track.preview;
    setCurrent(track);
    setProgress(0);
    void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);
  const next = reactExports.useCallback(() => {
    setQueue((q) => {
      const idx = current ? q.findIndex((t) => t.id === current.id) : -1;
      const nextTrack = q[idx + 1];
      if (nextTrack) start(nextTrack);
      else {
        audio.current?.pause();
        setPlaying(false);
      }
      return q;
    });
  }, [current, start]);
  reactExports.useEffect(() => {
    const el = audio.current;
    if (!el) return;
    const onTime = () => setProgress(el.duration ? el.currentTime / el.duration : 0);
    const onEnd = () => next();
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd);
    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
    };
  }, [current, next]);
  const value = reactExports.useMemo(() => ({
    current,
    playing,
    progress,
    play: (track, q) => {
      if (current?.id === track.id && audio.current) {
        if (audio.current.paused) void audio.current.play();
        else audio.current.pause();
        return;
      }
      setQueue(q && q.length ? q.filter((t) => t.preview) : [track]);
      start(track);
    },
    toggle: () => {
      const el = audio.current;
      if (!el) return;
      if (el.paused) void el.play();
      else el.pause();
    },
    next,
    stop: () => {
      audio.current?.pause();
      setCurrent(null);
      setPlaying(false);
    }
  }), [current, playing, progress, start, next]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PlayerContext.Provider, { value, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx(MiniPlayer, {})
  ] });
}
function useMusicPlayer() {
  const ctx = reactExports.useContext(PlayerContext);
  if (!ctx) throw new Error("useMusicPlayer fuera de MusicPlayerProvider");
  return ctx;
}
function MiniPlayer() {
  const ctx = reactExports.useContext(PlayerContext);
  if (!ctx?.current) return null;
  const { current, playing, progress, toggle, next, stop } = ctx;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-x-0 bottom-[88px] z-40 mx-auto w-full max-w-[440px] px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-2xl border border-border bg-card/95 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-2", children: [
      current.cover && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: current.cover, alt: "", className: "h-10 w-10 shrink-0 rounded-lg object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-bold", children: current.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate text-xs text-muted-foreground", children: [
          current.artist,
          " · vista previa"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": playing ? "Pausar" : "Reproducir", onClick: toggle, className: "grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground", children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Siguiente", onClick: next, className: "grid h-9 w-9 place-items-center rounded-full text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SkipForward, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Cerrar reproductor", onClick: stop, className: "grid h-9 w-9 place-items-center rounded-full text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-primary", style: { width: `${progress * 100}%` } }) })
  ] }) });
}
const KEY = "drop-visitante";
function visitorId() {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}
function useVisitTracker() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const id = visitorId();
    if (!id) return;
    try {
      void Promise.resolve(supabase.rpc.call(supabase, "drop_track_visit", { p_visitor: id })).catch(() => {
      });
    } catch {
    }
  }, [path]);
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Página no encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "La página que buscás no existe o se movió." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Volver al inicio"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "No pudimos cargar esta página" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Algo salió mal de nuestro lado. Probá de nuevo o volvé al inicio." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Reintentar"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Volver al inicio"
        }
      )
    ] })
  ] }) });
}
const Route$h = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#161616" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "DROP" },
      { title: "DROP · La experiencia musical interactiva" },
      { name: "description", content: "DROP convierte el lanzamiento de un álbum en una búsqueda del tesoro: misiones, ranking, comunidad y listening party exclusivo." },
      { name: "author", content: "DROP" },
      { property: "og:title", content: "DROP · La experiencia musical interactiva" },
      { property: "og:description", content: "DROP convierte el lanzamiento de un álbum en una búsqueda del tesoro: misiones, ranking, comunidad y listening party exclusivo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "DROP · La experiencia musical interactiva" },
      { name: "twitter:description", content: "DROP convierte el lanzamiento de un álbum en una búsqueda del tesoro: misiones, ranking, comunidad y listening party exclusivo." }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Anton&family=Bebas+Neue&family=Archivo+Black&family=DM+Serif+Display&family=Space+Mono:wght@700&family=Permanent+Marker&family=Covered+By+Your+Grace&family=Alfa+Slab+One&family=Rubik+Dirt&family=Special+Elite&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Syne:wght@700;800&display=swap" },
      { rel: "apple-touch-icon", href: "/icon-192.png" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "es", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$h.useRouteContext();
  useVisitTracker();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AuthProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(MusicPlayerProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-center" })
  ] });
}
const $$splitComponentImporter$g = () => import("./index-9ALEnkXM.mjs");
const Route$g = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Tu música suma"
    }, {
      name: "description",
      content: "Participá en experiencias de artistas, registrá los álbumes que escuchaste y convertí tu actividad musical en puntos."
    }, {
      property: "og:title",
      content: "DROP · Tu música suma"
    }, {
      property: "og:description",
      content: "Experiencias, álbumes y puntos para vivir la música con otros fans."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$g, "component")
});
const $$splitComponentImporter$f = () => import("./actividad-CIRXHGUO.mjs");
const Route$f = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Actividad"
    }, {
      name: "description",
      content: "Tu historial verificado en DROP: movimientos de puntos, misiones y recompensas."
    }, {
      property: "og:title",
      content: "DROP · Actividad"
    }, {
      property: "og:description",
      content: "Tu historial verificado en DROP."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const $$splitComponentImporter$e = () => import("./admin-D2NXSKp3.mjs");
const Route$e = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Panel de drops · DROP"
    }, {
      name: "robots",
      content: "noindex"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./auth-DOeSs0Q6.mjs");
const Route$d = createFileRoute()({
  validateSearch: (search) => ({
    mode: search.mode === "signup" ? "signup" : "login"
  }),
  head: () => ({
    meta: [{
      title: "Entrá a DROP · Tu cuenta"
    }, {
      name: "description",
      content: "Iniciá sesión o creá tu cuenta DROP con tu email."
    }, {
      property: "og:title",
      content: "Entrá a DROP"
    }, {
      property: "og:description",
      content: "Tu cuenta para vivir experiencias musicales."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./bienvenida-D4C7hFq8.mjs");
const Route$c = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Bienvenida a DROP · Cómo ganar puntos"
    }, {
      name: "description",
      content: "Descubrí cómo participar en drops, completar misiones y ganar puntos con tus álbumes."
    }, {
      property: "og:title",
      content: "Bienvenida a DROP"
    }, {
      property: "og:description",
      content: "Conocé tu recorrido musical y los puntos DROP."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const DROP_TABS = ["inicio", "misiones", "ranking", "comunidad"];
const items = [
  { tab: "inicio", label: "Inicio", icon: House },
  { tab: "misiones", label: "Misiones", icon: Target },
  { tab: "ranking", label: "Ranking", icon: Trophy },
  { tab: "comunidad", label: "Comunidad", icon: Users }
];
function DropNav({ tab, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[440px] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-1 rounded-3xl border border-border bg-card/90 p-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl", children: items.map(({ tab: t, label, icon: Icon }) => {
    const active = t === tab;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => onChange(t),
        "aria-current": active ? "page" : void 0,
        className: cn("flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition-colors", active ? "text-foreground" : "text-muted-foreground"),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn("grid h-9 w-9 place-items-center rounded-xl transition-all", active && "text-primary-foreground shadow-[var(--shadow-glow)]"),
              style: active ? { backgroundImage: "var(--gradient-drop)" } : void 0,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-none", children: label })
        ]
      },
      t
    );
  }) }) });
}
const $$splitComponentImporter$b = () => import("./drop-xO_uxurr.mjs");
const toTab = (t) => DROP_TABS.includes(t) ? t : t === "mapa" || t === "pasaporte" ? "inicio" : void 0;
const Route$b = createFileRoute()({
  validateSearch: (search) => ({
    d: typeof search.d === "string" && /^[a-z0-9-]{1,40}$/.test(search.d) ? search.d : void 0,
    tab: toTab(search.tab)
  }),
  head: () => ({
    meta: [{
      title: "DROP · Universo del artista"
    }, {
      name: "description",
      content: "Misiones, juegos, ranking, comunidad y recompensas de cada drop."
    }, {
      property: "og:title",
      content: "DROP · Universo del artista"
    }, {
      property: "og:description",
      content: "Misiones, juegos, ranking, comunidad y recompensas de cada drop."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./explorar-Dd8GHOq-.mjs");
const Route$a = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Drops"
    }, {
      name: "description",
      content: "Descubrí lanzamientos con DROP activo, opiniones de la comunidad, shows y artistas nuevos."
    }, {
      property: "og:title",
      content: "DROP · Drops"
    }, {
      property: "og:description",
      content: "Descubrí lanzamientos, reseñas, shows y artistas en DROP."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./invitado-DqqhDOQ2.mjs");
const Route$9 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Ingresar sin cuenta"
    }, {
      name: "description",
      content: "Entrá a DROP con un nombre temporal y una foto opcional, sin crear una cuenta."
    }, {
      property: "og:title",
      content: "DROP · Ingresar sin cuenta"
    }, {
      property: "og:description",
      content: "Explorá DROP con un perfil temporal sin guardar tus datos."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./landing-knFeKehm.mjs");
const TITLE = "DROP · Jugá los lanzamientos de tus artistas";
const DESCRIPTION = "Completá misiones, subí en el ranking y ganá entradas para el evento de lanzamiento. Gratis, para fans de la música en Argentina.";
const Route$8 = createFileRoute()({
  head: () => ({
    meta: [{
      title: TITLE
    }, {
      name: "description",
      content: DESCRIPTION
    }, {
      property: "og:title",
      content: TITLE
    }, {
      property: "og:description",
      content: DESCRIPTION
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:image",
      content: "/landing/drops.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./mi-drop-DPKleIE7.mjs");
const TABS = ["shows", "resenas", "actividad", "stats", "albumes"];
const Route$7 = createFileRoute()({
  validateSearch: (search) => ({
    tab: TABS.includes(search.tab) ? search.tab : void 0
  }),
  head: () => ({
    meta: [{
      title: "Mi perfil · DROP"
    }, {
      name: "description",
      content: "Tu perfil en DROP: colección de drops, reseñas, shows, actividad y estadísticas musicales."
    }, {
      property: "og:title",
      content: "Mi perfil · DROP"
    }, {
      property: "og:description",
      content: "Tu colección de drops, reseñas, shows y actividad musical."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./privacidad-v0outg8X.mjs");
const Route$6 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Política de privacidad · DROP"
    }, {
      name: "description",
      content: "Qué datos usa DROP, para qué y cómo pedir que los borremos."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./resenas-Dw1cntcD.mjs");
const Route$5 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Reseñas y shows"
    }, {
      name: "description",
      content: "Reseñas de álbumes y shows de la comunidad, próximos recitales y artistas para descubrir."
    }, {
      property: "og:title",
      content: "DROP · Reseñas y shows"
    }, {
      property: "og:description",
      content: "Reseñas, shows y artistas en DROP."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./reset-password-BZogesjb.mjs");
const Route$4 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Nueva contraseña"
    }, {
      name: "description",
      content: "Elegí una nueva contraseña para tu cuenta DROP."
    }, {
      property: "og:title",
      content: "DROP · Nueva contraseña"
    }, {
      property: "og:description",
      content: "Recuperá el acceso a tu cuenta DROP."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./shows-DftpD3is.mjs");
const Route$3 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Shows cerca tuyo"
    }, {
      name: "description",
      content: "Todos los recitales confirmados en tu ciudad, con link a la venta oficial de entradas."
    }, {
      property: "og:title",
      content: "DROP · Shows cerca tuyo"
    }, {
      property: "og:type",
      content: "website"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./spotify-dLvCojXA.mjs");
const Route$2 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "DROP · Conectando Spotify"
    }, {
      name: "robots",
      content: "noindex"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./terminos-BxkkUf9V.mjs");
const Route$1 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Términos y condiciones · DROP"
    }, {
      name: "description",
      content: "Las reglas para usar DROP: cuentas, puntos, juegos, rankings, desempates y premios."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./tienda-BUacgSD4.mjs");
const Route = createFileRoute()({
  validateSearch: (search) => ({
    a: typeof search.a === "string" && /^[a-z0-9-]{1,60}$/.test(search.a) ? search.a : void 0,
    v: search.v === "carrito" || search.v === "pedidos" ? search.v : void 0,
    pago: search.pago === "ok" || search.pago === "pendiente" || search.pago === "error" ? search.pago : void 0,
    ref: typeof search.ref === "string" && /^DRP-[A-Z0-9]{4,12}$/.test(search.ref) ? search.ref : void 0
  }),
  head: () => ({
    meta: [{
      title: "DROP · Tienda"
    }, {
      name: "description",
      content: "Merch oficial de tus artistas favoritos, con productos exclusivos para los fans del ranking."
    }, {
      property: "og:title",
      content: "DROP · Tienda"
    }, {
      property: "og:description",
      content: "Merch oficial de tus artistas favoritos."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const IndexRoute = Route$g.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$h
});
const ActividadRoute = Route$f.update({
  id: "/actividad",
  path: "/actividad",
  getParentRoute: () => Route$h
});
const AdminRoute = Route$e.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$h
});
const AuthRoute = Route$d.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$h
});
const BienvenidaRoute = Route$c.update({
  id: "/bienvenida",
  path: "/bienvenida",
  getParentRoute: () => Route$h
});
const DropRoute = Route$b.update({
  id: "/drop",
  path: "/drop",
  getParentRoute: () => Route$h
});
const ExplorarRoute = Route$a.update({
  id: "/explorar",
  path: "/explorar",
  getParentRoute: () => Route$h
});
const InvitadoRoute = Route$9.update({
  id: "/invitado",
  path: "/invitado",
  getParentRoute: () => Route$h
});
const LandingRoute = Route$8.update({
  id: "/landing",
  path: "/landing",
  getParentRoute: () => Route$h
});
const MiDropRoute = Route$7.update({
  id: "/mi-drop",
  path: "/mi-drop",
  getParentRoute: () => Route$h
});
const PrivacidadRoute = Route$6.update({
  id: "/privacidad",
  path: "/privacidad",
  getParentRoute: () => Route$h
});
const ResenasRoute = Route$5.update({
  id: "/resenas",
  path: "/resenas",
  getParentRoute: () => Route$h
});
const ResetPasswordRoute = Route$4.update({
  id: "/reset-password",
  path: "/reset-password",
  getParentRoute: () => Route$h
});
const ShowsRoute = Route$3.update({
  id: "/shows",
  path: "/shows",
  getParentRoute: () => Route$h
});
const SpotifyRoute = Route$2.update({
  id: "/spotify",
  path: "/spotify",
  getParentRoute: () => Route$h
});
const TerminosRoute = Route$1.update({
  id: "/terminos",
  path: "/terminos",
  getParentRoute: () => Route$h
});
const TiendaRoute = Route.update({
  id: "/tienda",
  path: "/tienda",
  getParentRoute: () => Route$h
});
const rootRouteChildren = {
  IndexRoute,
  ActividadRoute,
  AdminRoute,
  AuthRoute,
  BienvenidaRoute,
  DropRoute,
  ExplorarRoute,
  InvitadoRoute,
  LandingRoute,
  MiDropRoute,
  PrivacidadRoute,
  ResenasRoute,
  ResetPasswordRoute,
  ShowsRoute,
  SpotifyRoute,
  TerminosRoute,
  TiendaRoute
};
const routeTree = Route$h._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Precarga la pantalla al pasar o tocar un enlace, para que abra casi al instante.
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  DropNav as D,
  Route$b as R,
  Route$7 as a,
  Route as b,
  cn as c,
  router as r,
  useMusicPlayer as u
};
