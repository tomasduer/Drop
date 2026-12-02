import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useDropAuth, a as useServerFn } from "./AuthProvider-CNZ_7XW5.mjs";
import { B as Button } from "./button-wJnX9CqR.mjs";
import { g as getExploreData, s as saveDropAction, a as showAttendanceAction } from "./textarea-P-gffsce.mjs";
import { e as emptyExploreData, A as ALBUMS, u as useAlbumActions, a as AlbumReviewDialog } from "./albums-Bf42623h.mjs";
import { u as useDrops, i as airbagBanda, g as eventCrowd, j as arjonaHero, k as arjonaRed, l as laliCover, p as pcCover, e as arjonaCover, m as dillomCover } from "./drops-CRb7Aq5v.mjs";
import { A as ArtistLine } from "./ArtistLine-B2qm0wZZ.mjs";
import { c as Drawer, d as DrawerContent, e as DrawerHeader, f as DrawerTitle, g as DrawerDescription } from "./MobileShell-gmA2R642.mjs";
import { b as getShowsDiag, c as getReviewCovers, s as searchCatalog, d as getGenreCatalog, e as getExternalShows, a as getCatalogAlbum, g as getCatalogArtist } from "./music.functions-CEHgW0hH.mjs";
import { L as ListenButtons } from "./ListenButtons-CeJ9S7Cf.mjs";
import { u as useMusicPlayer } from "./router-BHJvriLI.mjs";
import { u as useLocalReviews, a as useNearbyShows, S as SeeAllShows, L as LocationBar, E as EmptyShows, b as ShowCard, N as NewReviewDialog, c as SongChip } from "./NewReviewDialog-B9CUnCk2.mjs";
import { s as supabase } from "./client-B2itNBhI.mjs";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription } from "./dialog-CEJR_gSY.mjs";
import { l as lali14 } from "./fan-avatars-_RI7rXqd.mjs";
import { f as Search, p as Star, a6 as Ticket, X, A as ArrowRight, a1 as Camera, ag as Music2, Q as MapPin, O as TrendingUp, ah as ExternalLink, ai as BookmarkCheck, N as Bookmark, a5 as CalendarDays, P as Pause, a as Play, e as Check, x as Plus, U as Users } from "../_libs/lucide-react.mjs";
const url$2 = "/assets/lali-12-DfkqJQe6.webp";
const lali12 = { url: url$2 };
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function CatalogResults({ query, genre, onSearch }) {
  const search = useServerFn(searchCatalog);
  const searchGenre = useServerFn(getGenreCatalog);
  const searchShows = useServerFn(getExternalShows);
  const [shows, setShows] = reactExports.useState([]);
  const [data, setData] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(false);
  const [album, setAlbum] = reactExports.useState(null);
  const [artist, setArtist] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!genre) return;
    let cancelled = false;
    setLoading(true);
    setError(false);
    setData(null);
    setShows([]);
    searchShows({ data: { artists: genre.artists.slice(0, 6) } }).then((r) => {
      if (!cancelled) setShows(r);
    }).catch(() => {
      if (!cancelled) setShows([]);
    });
    searchGenre({ data: { names: genre.artists, deezerGenre: genre.deezerGenre } }).then((r) => {
      if (!cancelled) setData(r);
    }).catch(() => {
      if (!cancelled) setError(true);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [genre?.name]);
  reactExports.useEffect(() => {
    if (genre) return;
    const q = query.trim();
    if (q.length < 2) {
      setData(null);
      setShows([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(false);
    const t = setTimeout(() => {
      searchShows({ data: { q } }).then((r) => {
        if (!cancelled) setShows(r);
      }).catch(() => {
        if (!cancelled) setShows([]);
      });
      search({ data: { q } }).then((r) => {
        if (!cancelled) setData(r);
      }).catch(() => {
        if (!cancelled) setError(true);
      }).finally(() => {
        if (!cancelled) setLoading(false);
      });
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query, genre?.name]);
  if (!genre && query.trim().length < 2) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: genre ? `${genre.name} en el catálogo` : "En el catálogo" }),
    genre && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "-mt-4 text-xs text-muted-foreground", children: [
      "Artistas que hacen ",
      genre.name.toLowerCase(),
      ", sus discos y canciones."
    ] }),
    genre && onSearch && (error || data && data.artists.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: genre.artists.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", className: "rounded-full", onClick: () => onSearch(n), children: n }, n)) }),
    loading && !data && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Buscando…" }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No pudimos conectar con el catálogo. Probá de nuevo en un rato." }),
    data && data.artists.length + data.albums.length + data.tracks.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: genre ? "No encontramos música de este género." : `Sin resultados para “${query}”.` }),
    data && data.artists.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Artistas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-4 overflow-x-auto px-5 pb-1", children: data.artists.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistChip, { artist: a, onOpen: () => setArtist(a.id) }, a.id)) })
    ] }),
    data && data.albums.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Álbumes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-3 overflow-x-auto px-5 pb-1", children: data.albums.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(AlbumCard, { album: a, onOpen: () => setAlbum(a.id) }, a.id)) })
    ] }),
    data && data.tracks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Canciones" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrackList, { tracks: data.tracks, showCover: true })
    ] }),
    shows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Próximos shows" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: shows.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: s.url, target: "_blank", rel: "noreferrer", className: "flex items-center gap-3 py-2.5", children: [
        s.image_url && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", src: s.image_url, alt: "", className: "h-12 w-16 shrink-0 rounded-lg object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-sm font-semibold", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block truncate text-xs text-muted-foreground", children: [
            s.event_date ? new Date(s.event_date).toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" }) : "Fecha a confirmar",
            " · ",
            s.venue,
            s.city ? `, ${s.city}` : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4 shrink-0 text-primary" })
      ] }) }, s.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlbumSheet, { id: album, onClose: () => setAlbum(null), onArtist: (id) => {
      setAlbum(null);
      setArtist(id);
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistSheet, { id: artist, onClose: () => setArtist(null), onAlbum: (id) => {
      setArtist(null);
      setAlbum(id);
    } })
  ] });
}
function ArtistChip({ artist, onOpen, wide }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onOpen, className: `${wide ? "w-full" : "w-20 shrink-0"} text-center`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", src: artist.picture, alt: artist.name, className: "mx-auto h-20 w-20 rounded-full object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 truncate text-xs font-bold", children: artist.name })
  ] });
}
function AlbumCard({ album, onOpen }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onOpen, className: "w-32 shrink-0 text-left", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", src: album.cover, alt: album.title, className: "aspect-square w-full rounded-xl object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 truncate text-sm font-bold", children: album.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate text-xs text-muted-foreground", children: [
      album.artist,
      album.year ? ` · ${album.year}` : ""
    ] })
  ] });
}
function TrackList({ tracks, showCover }) {
  const { current, playing, play } = useMusicPlayer();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "divide-y divide-border", children: tracks.map((t, i) => {
    const active = current?.id === t.id;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { disabled: !t.preview, onClick: () => play(t, tracks), className: "flex w-full items-center gap-3 py-2.5 text-left disabled:opacity-50", children: [
      showCover && t.cover ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { loading: "lazy", src: t.cover, alt: "", className: "h-10 w-10 shrink-0 rounded-lg object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 shrink-0 text-center text-xs text-muted-foreground", children: i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `block truncate text-sm font-semibold ${active ? "text-primary" : ""}`, children: t.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block truncate text-xs text-muted-foreground", children: [
          t.artist,
          showCover && t.album ? ` · ${t.album}` : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: fmt(t.duration) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border", children: active && playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3.5 w-3.5" }) })
    ] }) }, t.id);
  }) });
}
function AlbumSheet({ id, onClose, onArtist }) {
  const load = useServerFn(getCatalogAlbum);
  const { customAlbums, addAlbum, mode, reviews } = useDropAuth();
  const { listened, saving: marking, toggleListened, storeReview } = useAlbumActions();
  const [reviewing, setReviewing] = reactExports.useState(false);
  const { play } = useMusicPlayer();
  const [album, setAlbum] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(false);
  const [saving, setSaving] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!id) {
      setAlbum(null);
      return;
    }
    setError(false);
    setAlbum(null);
    load({ data: { id } }).then(setAlbum).catch(() => setError(true));
  }, [id]);
  const libraryId = album ? `dz-${album.id}` : "";
  const inLibrary = customAlbums.some((a) => a.id === libraryId);
  const isListened = listened.includes(libraryId);
  const libAlbum = album ? { id: libraryId, title: album.title, artist: album.artist, cover: album.cover } : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open: id !== null, onOpenChange: (o) => {
    if (!o) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerContent, { className: "mx-auto max-h-[90dvh] max-w-[440px]", children: !album ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { children: error ? "No pudimos abrir el álbum" : "Cargando álbum…" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { children: error ? "Probá de nuevo en un rato." : "Un segundo." })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto px-4 pb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerHeader, { className: "px-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: album.cover, alt: album.title, className: "h-28 w-28 shrink-0 rounded-xl object-cover shadow-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-primary", children: album.type === "single" ? "Single" : album.type === "ep" ? "EP" : "Álbum" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { className: "text-xl font-black leading-tight", children: album.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-1 text-sm font-semibold text-muted-foreground underline-offset-2 hover:underline", onClick: () => onArtist?.(album.artistId), children: album.artist }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { className: "text-xs", children: [album.year, `${album.trackList.length} canciones`, album.label].filter(Boolean).join(" · ") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => album.trackList[0] && play(album.trackList[0], album.trackList), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Play, {}),
        " Escuchar"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", disabled: inLibrary || saving, onClick: async () => {
        setSaving(true);
        const ok = await addAlbum({ id: libraryId, title: album.title, artist: album.artist, year: album.year, cover: album.cover });
        setSaving(false);
        if (ok) toast.success("Álbum sumado a tu biblioteca", { description: mode === "user" ? "Marcalo como escuchado acá abajo para sumar 120 puntos y reseñarlo." : "En modo invitado se guarda solo durante esta visita." });
      }, children: inLibrary ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, {}),
        " En tu biblioteca"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {}),
        " Sumar a mi biblioteca"
      ] }) })
    ] }),
    inLibrary && libAlbum && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 rounded-2xl border border-primary/40 bg-primary/10 p-3", children: [
      reviews[libraryId] && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-2 flex items-center gap-1 text-xs font-bold text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3 fill-current" }),
        "Tu opinión: ",
        reviews[libraryId].rating,
        "/5"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: isListened ? "secondary" : "default", disabled: marking, onClick: () => void toggleListened(libraryId), children: isListened ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, {}),
          " Escuchado"
        ] }) : "Marcar escuchado · +120" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", disabled: marking, onClick: async () => {
          if (!isListened && !await toggleListened(libraryId)) return;
          setReviewing(true);
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, {}),
          " ",
          reviews[libraryId] ? "Editar reseña" : "Puntuar y reseñar"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrackList, { tracks: album.trackList }),
    reviewing && libAlbum && listened.includes(libraryId) && /* @__PURE__ */ jsxRuntimeExports.jsx(AlbumReviewDialog, { album: libAlbum, review: reviews[libraryId], onClose: () => setReviewing(false), onSave: (review2) => {
      storeReview(libAlbum, review2);
      setReviewing(false);
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 mt-4 text-center text-xs font-bold text-muted-foreground", children: "Escuchalo completo en" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ListenButtons, { query: `${album.artist} ${album.title}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-center text-[11px] text-muted-foreground", children: "Vistas previas de 30 segundos · catálogo de Deezer" })
  ] }) }) });
}
function ArtistSheet({ id, onClose, onAlbum }) {
  const load = useServerFn(getCatalogArtist);
  const { play } = useMusicPlayer();
  const [artist, setArtist] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!id) {
      setArtist(null);
      return;
    }
    setError(false);
    setArtist(null);
    load({ data: { id } }).then(setArtist).catch(() => setError(true));
  }, [id]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Drawer, { open: id !== null, onOpenChange: (o) => {
    if (!o) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerContent, { className: "mx-auto max-h-[90dvh] max-w-[440px]", children: !artist ? /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { children: error ? "No pudimos abrir el artista" : "Cargando artista…" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerDescription, { children: error ? "Probá de nuevo en un rato." : "Un segundo." })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto px-4 pb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerHeader, { className: "px-0 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: artist.picture, alt: artist.name, className: "mx-auto h-28 w-28 rounded-full object-cover shadow-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DrawerTitle, { className: "mt-2 text-2xl font-black", children: artist.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DrawerDescription, { className: "flex items-center justify-center gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" }),
        artist.fans.toLocaleString("es-AR"),
        " fans"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "mb-2 w-full", onClick: () => artist.top[0] && play(artist.top[0], artist.top), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Play, {}),
      " Escuchar lo más popular"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ListenButtons, { query: artist.name, className: "mb-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Populares" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrackList, { tracks: artist.top, showCover: true }),
    artist.albums.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 mt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Discografía" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-4 flex gap-3 overflow-x-auto px-4 pb-1", children: artist.albums.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(AlbumCard, { album: a, onOpen: () => onAlbum(a.id) }, a.id)) })
    ] })
  ] }) }) });
}
const url$1 = "/assets/drop-photo-31-BpFihalT.webp";
const fanMaria = { url: url$1 };
const url = "/assets/drop-photo-33-oNWSxnWe.webp";
const fanLali = { url };
const generoPop = "/assets/genero-pop-BVJMgBGv.webp";
const generoUrbano = "/assets/genero-urbano-DvCEXcVt.webp";
const generoRock = "/assets/genero-rock-D6o-bBXb.webp";
const generoIndie = "/assets/genero-indie-DP0POzat.webp";
const generoElectronica = "/assets/genero-electronica-B8a_eUSm.webp";
const generoHiphop = "/assets/genero-hiphop-D7vZiymv.webp";
const generoRnb = "/assets/genero-rnb-Bf36EYQS.webp";
const generoPoppunk = "/assets/genero-poppunk-CubSVmka.webp";
const REVIEW_TYPE_LABEL = { album: "Álbum", song: "Canción", show: "Show", artist: "Artista" };
function Stars$1({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex gap-0.5 text-primary", "aria-label": `${value} de 5`, children: [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-3.5 w-3.5 ${v <= value ? "fill-current" : "opacity-30"}` }, v)) });
}
const fmtDate = (d) => new Date(d.length === 10 ? `${d}T12:00:00` : d).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
function ReviewViewer({ review: review2, image, onClose }) {
  const photos = review2.extras?.photos ?? [];
  const song = review2.extras?.song;
  const [index, setIndex] = reactExports.useState(0);
  const isShow = review2.subject_type === "show";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (o) => {
    if (!o) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "block max-h-[92dvh] w-[calc(100%-2rem)] max-w-sm overflow-y-auto overflow-x-hidden rounded-2xl p-0", children: [
    photos.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto rounded-t-2xl", onScroll: (e) => {
        const el = e.currentTarget;
        setIndex(Math.round(el.scrollLeft / el.clientWidth));
      }, children: photos.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p, alt: `Foto ${i + 1} del show`, className: "h-full w-full shrink-0 snap-center object-cover" }, i)) }),
      photos.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-3 top-2 flex gap-1", children: photos.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-0.5 flex-1 rounded-full ${i === index ? "bg-white" : "bg-white/40"}` }, i)) }),
      song && /* @__PURE__ */ jsxRuntimeExports.jsx(SongChip, { song, autoPlay: true, className: "absolute left-3 right-12 top-5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-black leading-tight", children: review2.subject_artist }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-90", children: review2.subject_title })
      ] })
    ] }) : image ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: image, alt: `Imagen de ${review2.subject_title}`, className: "aspect-square w-full rounded-t-2xl object-cover" }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 p-5 pt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-primary", children: REVIEW_TYPE_LABEL[review2.subject_type] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: review2.subject_title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          review2.subject_artist,
          " · reseña de ",
          review2.author_name || "fan de DROP"
        ] })
      ] }),
      isShow && (review2.extras?.venue || review2.extras?.date) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-xs text-muted-foreground", children: [
        review2.extras?.venue && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-primary" }),
          review2.extras.venue
        ] }),
        review2.extras?.date && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 text-primary" }),
          fmtDate(review2.extras.date)
        ] })
      ] }),
      song && photos.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SongChip, { song, autoPlay: isShow, className: "border border-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stars$1, { value: review2.rating }),
      review2.text && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-sm leading-relaxed", children: review2.text }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: fmtDate(review2.created_at) })
    ] })
  ] }) });
}
const airbagVivo = "/assets/airbag-vivo-cuTt3LXi.webp";
const DAY = 864e5;
const daysAgo = (n) => new Date(Math.floor(Date.now() / DAY) * DAY - n * DAY + 15 * 36e5).toISOString();
const DEMO_REVIEWS = [
  {
    id: "demo-show-airbag",
    user_id: "demo",
    author_name: "agus.en.vivo",
    subject_type: "show",
    subject_id: "demo-airbag-velez",
    subject_title: "El Club de la Pelea · Vélez",
    subject_artist: "Airbag",
    subject_image: null,
    rating: 5,
    created_at: daysAgo(3),
    text: 'Tres horas de show y no bajaron nunca la intensidad. Cuando arrancó "Por mil noches" se cayó el estadio. El sonido impecable desde la platea.',
    extras: { photos: [airbagVivo, eventCrowd, airbagBanda], venue: "Estadio Vélez Sarsfield, CABA", date: daysAgo(4).slice(0, 10), song: { id: 9001, title: "Por mil noches", artist: "Airbag", cover: airbagBanda } }
  },
  {
    id: "demo-show-arjona",
    user_id: "demo",
    author_name: "valen.setlist",
    subject_type: "show",
    subject_id: "demo-arjona-seco",
    subject_title: "Seco Tour",
    subject_artist: "Ricardo Arjona",
    subject_image: null,
    rating: 4,
    created_at: daysAgo(6),
    text: 'Íntimo y con muchas historias entre canción y canción. Lloré con "Señora de las cuatro décadas".',
    extras: { photos: [arjonaRed, arjonaHero], venue: "Movistar Arena, CABA", date: daysAgo(7).slice(0, 10), song: { id: 9002, title: "Señora de las cuatro décadas", artist: "Ricardo Arjona", cover: arjonaHero } }
  },
  {
    id: "demo-show-lali",
    user_id: "demo",
    author_name: "luli.primera.fila",
    subject_type: "show",
    subject_id: "demo-lali-river",
    subject_title: "Disciplina Tour",
    subject_artist: "LALI",
    subject_image: null,
    rating: 5,
    created_at: daysAgo(12),
    text: "La producción, los cambios de vestuario, el cuerpo de baile. LALI es otra liga en vivo.",
    extras: { photos: [lali12.url, lali14.url], venue: "Estadio River Plate, CABA", date: daysAgo(14).slice(0, 10), song: { id: 9003, title: "Disciplina", artist: "LALI", cover: lali12.url } }
  },
  {
    id: "demo-song-fanatico",
    user_id: "demo",
    author_name: "sofi.drops",
    subject_type: "song",
    subject_id: "demo-song-fanatico",
    subject_title: "Fanático",
    subject_artist: "LALI",
    subject_image: laliCover.url,
    rating: 5,
    created_at: daysAgo(2),
    text: "El estribillo no se te va más de la cabeza. Hit absoluto.",
    extras: { song: { id: 9004, title: "Fanático", artist: "LALI", cover: laliCover.url } }
  },
  {
    id: "demo-song-dillom",
    user_id: "demo",
    author_name: "nico.tracks",
    subject_type: "song",
    subject_id: "demo-song-munecas",
    subject_title: "Muñecas",
    subject_artist: "Dillom",
    subject_image: pcCover,
    rating: 4,
    created_at: daysAgo(5),
    text: "Arranca tranqui y explota. La letra pega fuerte, de lo mejor de Por cesárea.",
    extras: { song: { id: 9005, title: "Muñecas", artist: "Dillom", cover: pcCover } }
  }
];
const DEMO_COVER_LOOKUPS = {};
function review(id, author, kind, title, artist, rating, days, text, venue) {
  const key = `demo-${id}`;
  DEMO_COVER_LOOKUPS[key] = kind === "show" ? { type: "artist", q: artist, artist } : { type: kind === "album" ? "album" : "track", q: `${artist} ${title}`, artist };
  return {
    id: key,
    user_id: "demo",
    author_name: author,
    subject_type: kind,
    subject_id: key,
    subject_title: title,
    subject_artist: artist,
    subject_image: null,
    rating,
    created_at: daysAgo(days),
    text,
    extras: venue ? { venue, date: daysAgo(days + 1).slice(0, 10) } : null
  };
}
const CATALOG_REVIEWS = [
  // Álbumes
  review("clics-modernos", "fede.vinilos", "album", "Clics modernos", "Charly García", 5, 1, 'Lo puse en el tocadiscos de mi viejo y entendí todo. "Nos siguen pegando abajo" suena más actual que la mitad de lo que sale hoy. Un disco perfecto de punta a punta.'),
  review("debi-tirar", "cami.reggaeton", "album", "DeBÍ TiRAR MáS FOToS", "Bad Bunny", 5, 2, 'Pensé que iba a ser otro disco para perrear y terminé llorando con "DtMF". Lo de meter salsa y plena le salió redondo. Para mí el mejor de Benito.'),
  review("hmhas", "mili.escucha", "album", "HIT ME HARD AND SOFT", "Billie Eilish", 4, 4, 'Se escucha entero y en orden, no tiene relleno. "BIRDS OF A FEATHER" es la más pegadiza pero las que me volaron la cabeza son las de la segunda mitad.'),
  review("166", "tomi_rap", "album", "166", "Milo J", 5, 5, "Es muy pibe y escribe como si tuviera 40 años. La producción es tranqui pero cada letra pega. Escuchalo con auriculares y de noche."),
  review("artaud", "lu.spinettiana", "album", "Artaud", "Luis Alberto Spinetta", 5, 7, 'No hay mucho que agregar. Cada vez que lo escucho encuentro algo nuevo. "Bajan" me sigue erizando la piel.'),
  review("gnx", "joaco.beats", "album", "GNX", "Kendrick Lamar", 4, 8, 'Más directo que sus discos anteriores, menos conceptual, pero con una energía tremenda. "Not Like Us" ya era un himno y el resto del disco está a la altura.'),
  review("antes-de-ameri", "agus.trap", "album", "Antes de Ameri", "Duki", 4, 10, "Duki volviendo a las raíces. Algunos temas me sobran pero cuando le pega, le pega fuerte. Ideal para la previa."),
  review("motomami", "flor.en.loop", "album", "MOTOMAMI", "ROSALÍA", 4, 11, 'Al principio no lo entendí, lo sentí muy raro. A la tercera escucha me atrapó. "SAOKO" y "CANDY" no podrían ser más distintas y funcionan las dos.'),
  review("cancion-animal", "rodri.rockero", "album", "Canción animal", "Soda Stereo", 5, 13, 'El disco con el que me enamoré del rock. Las guitarras de Cerati en "De música ligera" son historia, pero escuchen "Té para tres".'),
  review("am", "pili.indie", "album", "AM", "Arctic Monkeys", 4, 15, 'Lo escuché mil veces en el secundario y lo sigo escuchando. "Do I Wanna Know?" es de esos riffs que reconocés en un segundo.'),
  review("un-mechon", "jaz.popera", "album", "Un mechón de pelo", "TINI", 4, 16, "El disco más personal de TINI. Se nota que lo escribió en un momento difícil. Menos hits de boliche y más letras para escuchar tranqui."),
  review("el-amor-despues", "marce.clasicos", "album", "El amor después del amor", "Fito Páez", 5, 19, 'Es EL disco argentino. Treinta y pico de años y lo sigo cantando entero. "Mariposa Tecknicolor" en vivo es otra cosa.'),
  review("jessico", "santi.babasonico", "album", "Jessico", "Babasónicos", 4, 22, 'Canchero, raro y lleno de hits. "Los calientes" y "El loco" no envejecieron nada. Un antes y un después para la banda.'),
  review("in-rainbows", "nacho.ondas", "album", "In Rainbows", "Radiohead", 5, 24, 'El Radiohead más cálido. "Weird Fishes" es de las canciones más lindas que escuché en mi vida.'),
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
  review("show-babasonicos", "santi.babasonico", "show", "Babasónicos en vivo", "Babasónicos", 5, 2, 'Sonaron impecables y Dárgelos es un frontman de otro planeta. Cerraron con "Putita" y nadie se quería ir.', "Movistar Arena, CABA"),
  review("show-milo", "tomi_rap", "show", "Milo J en vivo", "Milo J", 5, 4, "Increíble cómo canta todo el estadio cada letra. Tuvo un momento acústico que fue lo mejor de la noche.", "Movistar Arena, CABA"),
  review("show-fito", "marce.clasicos", "show", "Fito Páez en vivo", "Fito Páez", 4, 9, 'Tocó "El amor después del amor" entero y después un repaso de clásicos. Le faltó un poco de volumen al principio, después se acomodó.', "Hipódromo de Palermo, CABA"),
  review("show-nicki", "jaz.popera", "show", "Nicki Nicole en vivo", "Nicki Nicole", 4, 15, "Gran puesta en escena y mucha banda en vivo. Me hubiera gustado que tocara más temas viejos, pero la pasé genial.", "Movistar Arena, CABA"),
  review("show-motorizado", "maxi.motorizado", "show", "El Mató en vivo", "El Mató a un Policía Motorizado", 5, 20, 'Pogo, abrazos y gente llorando con "Chica de oro". Lo más parecido a una misa que viví.', "Estadio Obras, CABA"),
  review("show-duki", "agus.trap", "show", "Duki en vivo", "Duki", 3, 28, "La energía estuvo buenísima, pero el sonido desde la tribuna era bastante malo. En el campo me dijeron que se escuchaba mejor.", "Estadio River Plate, CABA")
];
const KEY = "drop-resenas-tapas-v1";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
};
const write = (v) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
  }
};
function useCatalogReviews() {
  const fetchCovers = useServerFn(getReviewCovers);
  const [covers, setCovers] = reactExports.useState({});
  reactExports.useEffect(() => {
    const cached = read();
    setCovers(cached);
    const missing = Object.entries(DEMO_COVER_LOOKUPS).filter(([k]) => !cached[k]).map(([key, l]) => ({ key, ...l }));
    if (!missing.length) return;
    fetchCovers({ data: { items: missing } }).then((found) => {
      const next = { ...cached, ...found };
      setCovers(next);
      write(next);
    }).catch(() => {
    });
  }, []);
  return reactExports.useMemo(() => CATALOG_REVIEWS.map((r) => covers[r.id] ? { ...r, subject_image: covers[r.id] } : r), [covers]);
}
const SHOW_IMAGES = { LALI: fanLali.url, "María Becerra": fanMaria.url, Dillom: dillomCover.url, Airbag: airbagBanda, "Ricardo Arjona": arjonaCover };
const reviewImage = (r) => r.extras?.photos?.[0] ?? (r.subject_type === "album" ? ALBUMS.find((a) => a.id === r.subject_id)?.cover : null) ?? r.subject_image ?? (r.subject_type === "show" ? SHOW_IMAGES[r.subject_artist] ?? eventCrowd : null);
const reviewKey = (r) => `${r.user_id}:${r.subject_type}:${r.subject_id}`;
const DISCOVER = ["LALI", "María Becerra", "TINI", "Dillom", "Emilia", "Nicki Nicole", "Milo J", "Trueno", "Bizarrap", "Duki"];
const GENRES = [
  {
    name: "Pop",
    detail: "LALI · María Becerra · TINI",
    image: generoPop,
    deezerGenre: 132,
    artists: ["Taylor Swift", "Katy Perry", "Dua Lipa", "Ariana Grande", "Sabrina Carpenter", "Olivia Rodrigo", "Shakira", "LALI", "María Becerra", "TINI", "Miranda!", "Emilia"]
  },
  {
    name: "Urbano",
    detail: "Duki · Lit Killah · Tiago PZK · Rusherking",
    image: generoUrbano,
    artists: ["Bad Bunny", "Karol G", "J Balvin", "Feid", "Duki", "Bizarrap", "Nicki Nicole", "Paulo Londra", "Tiago PZK", "Lit Killah", "Rusherking", "FMK"]
  },
  {
    name: "Rock",
    detail: "Airbag · Ciro y Los Persas",
    image: generoRock,
    deezerGenre: 152,
    artists: ["Queen", "Foo Fighters", "Arctic Monkeys", "Red Hot Chili Peppers", "Guns N' Roses", "Soda Stereo", "Airbag", "Divididos", "La Renga", "Babasónicos", "Ciro y Los Persas", "Patricio Rey y sus Redonditos de Ricota"]
  },
  {
    name: "Indie",
    detail: "Silvestre y la Naranja · El Zar · Conociendo Rusia",
    image: generoIndie,
    deezerGenre: 85,
    artists: ["Tame Impala", "The Strokes", "Phoebe Bridgers", "Mac DeMarco", "Arcade Fire", "Vampire Weekend", "Conociendo Rusia", "Bandalos Chinos", "Usted Señálemelo", "Silvestre y la Naranja", "El Zar", "Juan Ingaramo"]
  },
  {
    name: "Electrónica",
    detail: "Hernán Cattáneo · Nick Warren",
    image: generoElectronica,
    deezerGenre: 106,
    artists: ["Daft Punk", "Calvin Harris", "David Guetta", "Martin Garrix", "Fred again..", "Peggy Gou", "Charlotte de Witte", "Kygo", "Disclosure", "Bicep", "Nick Warren", "Hernán Cattáneo"]
  },
  {
    name: "Hip-hop",
    detail: "Trueno · Wos · Milo J",
    image: generoHiphop,
    deezerGenre: 116,
    artists: ["Kendrick Lamar", "Drake", "Eminem", "Travis Scott", "Kanye West", "J. Cole", "Tyler, The Creator", "Mac Miller", "Trueno", "Wos", "Milo J", "Dillom"]
  },
  {
    name: "R&B",
    detail: "Nathy Peluso · NAFTA",
    image: generoRnb,
    deezerGenre: 165,
    artists: ["The Weeknd", "SZA", "Beyoncé", "Frank Ocean", "Alicia Keys", "Usher", "Daniel Caesar", "H.E.R.", "Giveon", "Summer Walker", "Nathy Peluso", "NAFTA"]
  },
  {
    name: "Pop punk",
    detail: "Simple Plan · Eruca Sativa",
    image: generoPoppunk,
    artists: ["Green Day", "Blink-182", "Paramore", "Avril Lavigne", "Simple Plan", "Sum 41", "Fall Out Boy", "My Chemical Romance", "Good Charlotte", "All Time Low", "Yellowcard", "Eruca Sativa"]
  }
];
function Stars({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-0.5 text-primary", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-3 w-3 ${value >= n ? "fill-current" : "text-muted-foreground"}` }, n)) });
}
function ExplorarView({ section = "drops" }) {
  const isDrops = section === "drops";
  const { mode, state, saveProfile } = useDropAuth();
  const navigate = useNavigate();
  const fetchExplore = useServerFn(getExploreData);
  const saveDrop = useServerFn(saveDropAction);
  useServerFn(showAttendanceAction);
  const [data, setData] = reactExports.useState(emptyExploreData);
  const [query, setQuery] = reactExports.useState("");
  const [openGenre, setOpenGenre] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (window.location.hash !== "#shows") return;
    const t = setTimeout(() => document.getElementById("shows")?.scrollIntoView({ behavior: "smooth", block: "start" }), 500);
    return () => clearTimeout(t);
  }, []);
  const [reading, setReading] = reactExports.useState(null);
  const [writing, setWriting] = reactExports.useState(null);
  const [reviewFilter, setReviewFilter] = reactExports.useState("todas");
  const localReviews = useLocalReviews();
  const catalogReviews = useCatalogReviews();
  const [savingDrop, setSavingDrop] = reactExports.useState(null);
  const fetchDiag = useServerFn(getShowsDiag);
  const [showsDiag, setShowsDiag] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (typeof window === "undefined" || !new URLSearchParams(window.location.search).has("diag")) return;
    fetchDiag().then(setShowsDiag).catch((e) => setShowsDiag([`Error: ${e instanceof Error ? e.message : String(e)}`]));
  }, []);
  const nearby = useNearbyShows();
  reactExports.useEffect(() => {
    if (mode !== "user") {
      const db = supabase;
      Promise.all([
        db.from("reviews").select("*").order("created_at", { ascending: false }).limit(30),
        db.from("shows").select("*").order("event_date", { ascending: true }).limit(30)
      ]).then(([r, sh]) => setData({ ...emptyExploreData, reviews: r.data ?? [], shows: sh.data ?? [] })).catch(() => setData(emptyExploreData));
      return;
    }
    fetchExplore().then(setData).catch(() => setData(emptyExploreData));
  }, [mode]);
  const catalog = useDrops();
  const q = query.trim().toLowerCase();
  const match = (...parts) => !q || parts.some((p) => p?.toLowerCase().includes(q));
  const visibleDrops = catalog.filter((d) => match(d.artist, d.title, d.fandom));
  const activeDrops = visibleDrops.filter((d) => d.status === "active");
  const upcomingDrops = visibleDrops.filter((d) => d.status === "upcoming");
  const archivedDrops = visibleDrops.filter((d) => d.status === "archived");
  const myScore = (id) => state.balances.find((b) => b.campaign_id === id)?.score ?? 0;
  const allReviews = reactExports.useMemo(() => {
    const seen = /* @__PURE__ */ new Set();
    const merged = [...localReviews, ...data.reviews].filter((r) => {
      const k = reviewKey(r);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const demos = DEMO_REVIEWS.filter((d) => !data.reviews.some((r) => r.subject_type === d.subject_type));
    return [...merged, ...demos, ...catalogReviews].sort((a, b) => b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id));
  }, [localReviews, data.reviews, catalogReviews]);
  const visibleReviews = allReviews.filter((r) => reviewFilter === "todas" || r.subject_type === reviewFilter).filter((r) => match(r.subject_title, r.subject_artist, r.author_name, r.text, r.extras?.venue));
  const visibleShows = nearby.groups.filter((g) => match(g.show.title, g.show.artist, g.show.city, g.show.venue));
  const visibleGenres = GENRES.filter((g) => match(g.name, g.detail));
  const onSaveDrop = async (drop) => {
    if (mode !== "user") {
      toast.message("Creá una cuenta para guardar drops en tu colección.");
      return;
    }
    const saved = data.mySavedDropIds.includes(drop.id);
    setSavingDrop(drop.id);
    try {
      await saveDrop({ data: { campaign_id: drop.id, save: !saved } });
      setData((d) => ({ ...d, mySavedDropIds: saved ? d.mySavedDropIds.filter((id) => id !== drop.id) : [...d.mySavedDropIds, drop.id] }));
      toast.success(saved ? "Drop quitado de Mis DROPS" : "Drop guardado en Mis DROPS");
    } catch {
      toast.error("El guardado se activa al aceptar los cambios de datos del borrador.");
    } finally {
      setSavingDrop(null);
    }
  };
  const onEnterDrop = (drop) => {
    void navigate({ to: "/drop", search: { d: drop.id } });
  };
  const SaveButton = ({ drop }) => {
    const saved = data.mySavedDropIds.includes(drop.id);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          void onSaveDrop(drop);
        },
        disabled: savingDrop === drop.id,
        "aria-label": saved ? `Quitar ${drop.title} de Mis DROPS` : `Guardar ${drop.title} en Mis DROPS`,
        className: `grid h-9 w-9 shrink-0 place-items-center rounded-full border backdrop-blur ${saved ? "border-primary bg-primary/25 text-primary" : "border-border bg-background/60 text-foreground"}`,
        children: saved ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-4 w-4" })
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black leading-tight", children: isDrops ? "Elegí tu próximo drop" : "Reseñas y shows" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: isDrops ? "Cada lanzamiento es un juego: misiones, ranking y recompensas con tus artistas. Podés sumarte a todos los que quieras." : "Leé lo que opinan los fans, puntuá tus álbumes y encontrá los próximos shows." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mt-4 flex items-center gap-2 rounded-2xl border border-input bg-card px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: query,
            onChange: (e) => {
              setQuery(e.target.value);
              setOpenGenre(null);
            },
            placeholder: openGenre ? `Género: ${openGenre.name}` : isDrops ? "Buscá un artista o un drop" : "Álbumes, artistas, shows, reseñas…",
            className: "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          }
        )
      ] }),
      !isDrops && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setWriting({ kind: "album" }), className: "flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-black text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4" }),
          "Escribir reseña"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#shows", onClick: (e) => {
          e.preventDefault();
          document.getElementById("shows")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, className: "flex items-center justify-center gap-2 rounded-2xl border border-primary/40 py-3 text-sm font-black text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "h-4 w-4" }),
          "Ver shows"
        ] })
      ] })
    ] }),
    openGenre && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setOpenGenre(null), className: "mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-black text-primary-foreground", children: [
      "Género: ",
      openGenre.name,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
    ] }),
    (!isDrops || openGenre) && /* @__PURE__ */ jsxRuntimeExports.jsx(CatalogResults, { query, genre: openGenre, onSearch: (name) => {
      setOpenGenre(null);
      setQuery(name);
    } }),
    isDrops && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      activeDrops.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Drops activos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Participá ahora: sumá puntos y competí en el ranking." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: activeDrops.map((drop) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "article",
          {
            role: "button",
            tabIndex: 0,
            onClick: () => onEnterDrop(drop),
            onKeyDown: (e) => {
              if (e.key === "Enter") onEnterDrop(drop);
            },
            className: "relative cursor-pointer overflow-hidden rounded-3xl border border-primary/40 shadow-[var(--shadow-glow)]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: drop.artist, loading: "lazy", className: "h-60 w-full object-cover" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 top-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SaveButton, { drop }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-primary-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" }),
                "Activo"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-4 bottom-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-black leading-tight", children: drop.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: drop.tagline }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: myScore(drop.id) > 0 ? `Participando · ${myScore(drop.id).toLocaleString("es-AR")} pts` : "Todavía no participás" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-black text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: [
                    "Entrar al drop ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" })
                  ] })
                ] })
              ] })
            ]
          },
          drop.id
        )) })
      ] }),
      upcomingDrops.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Próximamente" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Drops anunciados. Activá el aviso y enterate primero." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-3 overflow-x-auto px-5 pb-2", children: upcomingDrops.map((drop) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onEnterDrop(drop), className: "w-44 shrink-0 text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden rounded-2xl border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.hero, alt: drop.artist, loading: "lazy", className: "h-full w-full object-cover opacity-70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 top-2 rounded-full bg-background/80 px-2 py-0.5 text-[11px] font-black uppercase", children: "Próximamente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute inset-x-3 bottom-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs font-bold text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-base font-black leading-tight", children: drop.title })
          ] })
        ] }) }, drop.id)) })
      ] }),
      archivedDrops.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7 rounded-3xl border border-border bg-[linear-gradient(160deg,oklch(0.2_0.03_60/0.6),transparent)] p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "📼 Archivo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Drops que ya terminaron. Volvé a recorrerlos, mirá el ranking final y tus logros." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: archivedDrops.map((drop) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onEnterDrop(drop), className: "flex w-full items-center gap-3 rounded-2xl border border-border bg-background/50 p-2 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: drop.album, alt: "", loading: "lazy", className: "h-16 w-16 shrink-0 rounded-xl object-cover sepia-[0.4]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-xs font-bold text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistLine, { drop }),
              " · ",
              drop.dates
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-base font-black", children: drop.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs text-primary", children: myScore(drop.id) > 0 ? `Participaste · ${myScore(drop.id).toLocaleString("es-AR")} pts` : "Ver cómo terminó" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 shrink-0 text-muted-foreground" })
        ] }, drop.id)) })
      ] }),
      visibleDrops.length === 0 && q && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground", children: "Ningún drop coincide con esa búsqueda." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/resenas", className: "mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground", style: { backgroundImage: "var(--gradient-drop)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-black", children: "Reseñas y shows" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs text-muted-foreground", children: "Opiniones de fans, próximos recitales y artistas para descubrir." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 shrink-0 text-muted-foreground" })
      ] })
    ] }),
    !isDrops && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex items-end justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Reseñas de la comunidad" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex gap-2 overflow-x-auto pb-1", children: [["todas", "Todas"], ["album", "Álbumes"], ["song", "Canciones"], ["show", "Shows"]].map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: reviewFilter === id ? "default" : "outline", className: "shrink-0 rounded-full text-[11px]", onClick: () => setReviewFilter(id), children: label }, id)) }),
        visibleReviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-dashed border-border bg-card/50 p-5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: "Todavía no hay reseñas de la comunidad" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Las opiniones publicadas por fans aparecen acá: álbumes, canciones y shows." }),
          mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-primary", children: "Creá una cuenta para publicar y leer reseñas." })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-3 overflow-x-auto px-5 pb-2", children: visibleReviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "w-44 shrink-0 rounded-2xl border border-border bg-card p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setReading(r), className: "relative mb-2 block w-full overflow-hidden rounded-xl", "aria-label": `Ver reseña de ${r.subject_title}`, children: [
            reviewImage(r) ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: reviewImage(r) ?? void 0, alt: `Imagen de ${r.subject_title}`, loading: "lazy", className: `w-full object-cover ${r.subject_type === "show" ? "aspect-[4/5]" : "aspect-square"}` }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid aspect-square w-full place-items-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-6 w-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-1.5 top-1.5 rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide", children: REVIEW_TYPE_LABEL[r.subject_type] }),
            (r.extras?.photos?.length ?? 0) > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute right-1.5 top-1.5 flex items-center gap-0.5 rounded-full bg-background/85 px-1.5 py-0.5 text-[10px] font-bold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3 w-3" }),
              r.extras?.photos?.length
            ] }),
            r.extras?.song && r.subject_type === "show" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute inset-x-1.5 bottom-1.5 flex items-center gap-1 truncate rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-3 w-3 shrink-0 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: r.extras.song.title })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-bold", children: r.subject_type === "show" ? r.subject_artist : r.subject_title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs text-muted-foreground", children: r.subject_type === "show" ? r.subject_title : r.subject_artist || REVIEW_TYPE_LABEL[r.subject_type] }),
          r.extras?.venue && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1 truncate text-[11px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: r.extras.venue })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stars, { value: r.rating }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
            "por ",
            r.author_name || "fan de DROP"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "link", size: "sm", className: "mt-1 h-auto px-0 text-xs", onClick: () => setReading(r), children: r.subject_type === "show" && r.extras?.photos?.length ? "Ver fotos y reseña" : "Leer reseña" })
        ] }, r.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "shows", className: "mt-7 scroll-mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-end justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-black", children: "Shows cerca tuyo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SeeAllShows, {})
        ] }),
        showsDiag && /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "mb-3 whitespace-pre-wrap rounded-xl border border-border bg-card p-3 text-[11px]", children: showsDiag.join("\n") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LocationBar, { nearby }),
        visibleShows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyShows, { city: nearby.city, loading: nearby.loading }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 flex gap-3 overflow-x-auto px-5 pb-2", children: visibleShows.slice(0, 12).map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShowCard, { group: g, showKm: !!nearby.location, onReview: (show) => setWriting({ kind: "show", show }) }, g.key)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-xl font-black", children: "Explorar por género" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: visibleGenres.map((genre) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          setOpenGenre(genre);
          setQuery("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, className: "relative h-24 overflow-hidden rounded-2xl border border-border text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { decoding: "async", src: genre.image, alt: "", loading: "lazy", className: "absolute inset-0 h-full w-full object-cover opacity-60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0", style: { backgroundImage: "linear-gradient(180deg, transparent 30%, oklch(0 0 0 / 0.75)), var(--gradient-drop-soft)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-2 left-3 right-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-black", children: genre.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-[11px] text-muted-foreground", children: genre.detail })
          ] })
        ] }, genre.name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-1 text-xl font-black", children: "Artistas para descubrir" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-muted-foreground", children: "Tocá un nombre para escuchar sus canciones." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: DISCOVER.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "rounded-full", onClick: () => {
          setQuery(name);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 text-primary" }),
          name
        ] }, name)) })
      ] })
    ] }),
    reading && /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewViewer, { review: reading, image: reviewImage(reading), onClose: () => setReading(null) }),
    writing && /* @__PURE__ */ jsxRuntimeExports.jsx(
      NewReviewDialog,
      {
        initialKind: writing.kind,
        initialShow: writing.show,
        shows: [...data.shows, ...nearby.shows],
        onClose: () => setWriting(null),
        onPublished: (r) => {
          setWriting(null);
          setReviewFilter(r.subject_type === "show" || r.subject_type === "song" || r.subject_type === "album" ? r.subject_type : "todas");
          if (mode === "user") setData((d) => ({ ...d, reviews: [r, ...d.reviews.filter((x) => reviewKey(x) !== reviewKey(r))] }));
        }
      }
    ),
    mode !== "user" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 rounded-2xl border border-primary/40 bg-primary/5 p-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: "Estás explorando como invitado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Creá una cuenta para guardar drops, publicar reseñas y registrar shows." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "mt-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", search: { mode: "signup" }, children: [
        "Crear cuenta ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {})
      ] }) })
    ] })
  ] });
}
export {
  ExplorarView as E
};
