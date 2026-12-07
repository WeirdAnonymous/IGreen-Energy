CREATE TABLE public.sol_conversations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), token_hash text NOT NULL UNIQUE, consent_at timestamptz NOT NULL DEFAULT now(), created_at timestamptz NOT NULL DEFAULT now(), expires_at timestamptz NOT NULL DEFAULT (now() + interval '30 days'), busy_until timestamptz);
GRANT ALL ON public.sol_conversations TO service_role;
ALTER TABLE public.sol_conversations ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.sol_messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), conversation_id uuid NOT NULL REFERENCES public.sol_conversations(id) ON DELETE CASCADE, role text NOT NULL CHECK (role IN ('user','assistant')), content text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.sol_messages TO service_role;
ALTER TABLE public.sol_messages ENABLE ROW LEVEL SECURITY;
CREATE INDEX sol_messages_conversation_time ON public.sol_messages (conversation_id, created_at);