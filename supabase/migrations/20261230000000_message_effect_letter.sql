-- La carta a los Reyes viaja como mensaje de texto del peque con la marca
-- effect='letter' (mismo precedente que 'surprise'). Ampliación aditiva del
-- CHECK: no toca datos ni otros valores.
ALTER TABLE public.room_messages DROP CONSTRAINT room_messages_effect_check;
ALTER TABLE public.room_messages ADD CONSTRAINT room_messages_effect_check
  CHECK ((effect IS NULL) OR (effect = ANY (ARRAY['surprise'::text, 'letter'::text])));
