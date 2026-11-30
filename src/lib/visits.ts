import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

// Cuenta visitas para el dashboard de admin: un id anónimo por navegador y una llamada por
// pantalla vista (RPC drop_track_visit, supabase/demo/20-visitas.sql). Si falla, no pasa nada.
const KEY = "drop-visitante";
function visitorId(): string | null {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) { id = crypto.randomUUID(); localStorage.setItem(KEY, id); }
    return id;
  } catch { return null; }
}

export function useVisitTracker() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const id = visitorId();
    if (!id) return;
    type Rpc = (fn: string, args: Record<string, unknown>) => PromiseLike<unknown>;
    try {
      void Promise.resolve((supabase.rpc as unknown as Rpc).call(supabase, "drop_track_visit", { p_visitor: id })).catch(() => { /* sin conexión o sin instalar */ });
    } catch { /* nunca romper la página por el contador */ }
  }, [path]);
}
