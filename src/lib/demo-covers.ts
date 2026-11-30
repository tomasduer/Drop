import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getReviewCovers } from "@/lib/music.functions";
import { CATALOG_REVIEWS, DEMO_COVER_LOOKUPS } from "@/lib/demo-reviews";
import type { CommunityReview } from "@/lib/explore-data";

// Las tapas de las reseñas de ejemplo se buscan una sola vez y quedan guardadas en este dispositivo.
const KEY = "drop-resenas-tapas-v1";
const read = (): Record<string, string> => { try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>; } catch { return {}; } };
const write = (v: Record<string, string>) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

/** Reseñas de ejemplo de todo tipo de artistas, con su tapa (álbum/canción) o foto del artista (show). */
export function useCatalogReviews(): CommunityReview[] {
  const fetchCovers = useServerFn(getReviewCovers);
  const [covers, setCovers] = useState<Record<string, string>>({});
  useEffect(() => {
    const cached = read();
    setCovers(cached);
    const missing = Object.entries(DEMO_COVER_LOOKUPS).filter(([k]) => !cached[k]).map(([key, l]) => ({ key, ...l }));
    if (!missing.length) return;
    fetchCovers({ data: { items: missing } })
      .then((found) => { const next = { ...cached, ...found }; setCovers(next); write(next); })
      .catch(() => { /* sin catálogo: se ven sin tapa */ });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return useMemo(() => CATALOG_REVIEWS.map((r) => (covers[r.id] ? { ...r, subject_image: covers[r.id] } : r)), [covers]);
}
