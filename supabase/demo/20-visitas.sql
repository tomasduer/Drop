-- Visitas a la app: una fila por visitante y día (hora de Argentina), con la cantidad de
-- pantallas vistas. El visitante es un id anónimo guardado en el navegador; si inició sesión
-- también queda su user_id. Nadie puede leer la tabla directo: solo las admins por RPC.
CREATE TABLE IF NOT EXISTS public.app_visits (
  day date NOT NULL,
  visitor text NOT NULL,
  user_id uuid,
  views int NOT NULL DEFAULT 1,
  first_at timestamptz NOT NULL DEFAULT now(),
  last_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (day, visitor)
);
ALTER TABLE public.app_visits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.app_visits FROM anon, authenticated;

-- La app llama a esta función en cada pantalla (invitados incluidos).
CREATE OR REPLACE FUNCTION public.drop_track_visit(p_visitor text) RETURNS void
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF p_visitor IS NULL OR length(p_visitor) < 8 OR length(p_visitor) > 64 THEN RETURN; END IF;
  INSERT INTO app_visits (day, visitor, user_id)
  VALUES ((now() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date, p_visitor, auth.uid())
  ON CONFLICT (day, visitor) DO UPDATE
    SET views = app_visits.views + 1, last_at = now(), user_id = coalesce(auth.uid(), app_visits.user_id);
END $$;
REVOKE ALL ON FUNCTION public.drop_track_visit(text) FROM public;
GRANT EXECUTE ON FUNCTION public.drop_track_visit(text) TO anon, authenticated;

-- Resumen para el dashboard (solo administradoras).
CREATE OR REPLACE FUNCTION public.drop_admin_visits() RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE
  v_today date := (now() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date;
BEGIN
  IF NOT public.is_drop_admin() THEN RAISE EXCEPTION 'solo administradoras'; END IF;
  RETURN jsonb_build_object(
    'today', (SELECT count(*) FROM app_visits WHERE day = v_today),
    'week', (SELECT count(DISTINCT visitor) FROM app_visits WHERE day > v_today - 7),
    'month', (SELECT count(DISTINCT visitor) FROM app_visits WHERE day > v_today - 30),
    'total', (SELECT count(DISTINCT visitor) FROM app_visits),
    'views_30d', (SELECT coalesce(sum(views), 0) FROM app_visits WHERE day > v_today - 30),
    'users_30d', (SELECT count(DISTINCT user_id) FROM app_visits WHERE day > v_today - 30 AND user_id IS NOT NULL),
    'guests_30d', (SELECT count(DISTINCT visitor) FROM app_visits WHERE day > v_today - 30 AND user_id IS NULL
                     AND visitor NOT IN (SELECT visitor FROM app_visits WHERE user_id IS NOT NULL)),
    'daily', (SELECT jsonb_agg(jsonb_build_object('day', d::date, 'visitors',
                (SELECT count(*) FROM app_visits v WHERE v.day = d::date)) ORDER BY d)
              FROM generate_series(v_today - 13, v_today, interval '1 day') d)
  );
END $$;
REVOKE ALL ON FUNCTION public.drop_admin_visits() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.drop_admin_visits() TO authenticated;
