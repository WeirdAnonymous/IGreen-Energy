CREATE TABLE public.interest_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), event_type text NOT NULL CHECK (event_type IN ('visit','connection_view','interest','quiz_result')), connection text CHECK (connection IN ('green','solar','placas','livre','mob','seguros','telecom')), source text NOT NULL DEFAULT 'direct' CHECK (source IN ('direct','qr')), created_at timestamptz NOT NULL DEFAULT now());
GRANT INSERT ON public.interest_events TO anon, authenticated;
GRANT ALL ON public.interest_events TO service_role;
ALTER TABLE public.interest_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors may record anonymous events" ON public.interest_events FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE INDEX interest_events_created_at_idx ON public.interest_events (created_at);