ALTER TABLE public.sol_conversations
  DROP CONSTRAINT IF EXISTS sol_conversations_token_hash_key;

ALTER TABLE public.sol_conversations
  ADD COLUMN IF NOT EXISTS title text NOT NULL DEFAULT 'Nova conversa',
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS last_message_at timestamptz,
  ADD COLUMN IF NOT EXISTS generation_id uuid;

UPDATE public.sol_conversations
SET updated_at = created_at
WHERE updated_at IS NULL;

ALTER TABLE public.sol_messages
  ADD COLUMN IF NOT EXISTS client_message_id uuid;

CREATE UNIQUE INDEX IF NOT EXISTS sol_messages_client_message_unique
  ON public.sol_messages (conversation_id, client_message_id)
  WHERE client_message_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS sol_conversations_session_updated
  ON public.sol_conversations (token_hash, updated_at DESC);

CREATE OR REPLACE FUNCTION public.complete_sol_response(
  p_conversation_id uuid,
  p_generation_id uuid,
  p_content text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF p_content IS NULL OR char_length(p_content) = 0 OR char_length(p_content) > 50000 THEN
    RAISE EXCEPTION 'invalid Sol response length';
  END IF;

  UPDATE public.sol_conversations
  SET busy_until = NULL,
      generation_id = NULL,
      updated_at = now(),
      last_message_at = now()
  WHERE id = p_conversation_id
    AND generation_id = p_generation_id;

  IF NOT FOUND THEN
    RETURN false;
  END IF;

  INSERT INTO public.sol_messages (conversation_id, role, content)
  VALUES (p_conversation_id, 'assistant', p_content);

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.complete_sol_response(uuid, uuid, text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_sol_response(uuid, uuid, text) TO service_role;