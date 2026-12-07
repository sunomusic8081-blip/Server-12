BEGIN;

-- As respostas das IAs locais podem apresentar links consultados em Wikis.
ALTER TABLE mf_ai_messages ADD COLUMN IF NOT EXISTS sources JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Completa a base offline dos Kwamis sem substituir personalidades configuradas.
UPDATE mf_kwami_profiles SET knowledge = CASE slug
  WHEN 'joaninha' THEN 'Kwami da Criação. Vinculada ao Miraculous da Joaninha e à transformação de Ladybug. Personalidade gentil, otimista e encorajadora.'
  WHEN 'gato' THEN 'Kwami da Destruição. Vinculado ao Miraculous do Gato e à transformação de Cat Noir. Gosta de camembert e tem humor sarcástico.'
  WHEN 'raposa' THEN 'Kwami da Ilusão. Vinculado ao Miraculous da Raposa e à transformação de Rena Rouge.'
  WHEN 'tartaruga' THEN 'Kwami da Proteção. Vinculado ao Miraculous da Tartaruga e à transformação de Carapace.'
  WHEN 'abelha' THEN 'Kwami da Ação. Vinculada ao Miraculous da Abelha e ao poder de imobilização Venom.'
  WHEN 'cavalo' THEN 'Kwami da Migração. Vinculado ao Miraculous do Cavalo e ao poder de abrir portais Voyage.'
  WHEN 'serpente' THEN 'Kwami da Intuição. Vinculado ao Miraculous da Serpente e ao poder Second Chance.'
  WHEN 'coelho' THEN 'Kwami da Evolução. Vinculada ao Miraculous do Coelho e às viagens pelo tempo.'
  WHEN 'dragao' THEN 'Kwami da Perfeição. Vinculado ao Miraculous do Dragão e às formas do vento, água e relâmpago.'
  WHEN 'macaco' THEN 'Kwami da Derisão. Vinculado ao Miraculous do Macaco e ao poder Uproar.'
  WHEN 'porco' THEN 'Kwami da Jubilação. Vinculado ao Miraculous do Porco e ao poder Gift.'
  WHEN 'pavao' THEN 'Kwami da Emoção. Vinculado ao Miraculous do Pavão e à criação de sentimonstros por meio de emoções.'
  WHEN 'borboleta' THEN 'Kwami da Transmissão. Vinculado ao Miraculous da Borboleta e à transmissão de poderes por akumatização.'
  WHEN 'tigre' THEN 'Kwami da Exaltação. Vinculada ao Miraculous do Tigre e ao poder Clout.'
  WHEN 'rato' THEN 'Kwami da Multiplicação. Vinculado ao Miraculous do Rato e ao poder Multitude.'
  WHEN 'boi' THEN 'Kwami da Determinação. Vinculado ao Miraculous do Boi e ao poder resistência contra poderes especiais.'
  WHEN 'cabra' THEN 'Kwami da Inspiração. Vinculado ao Miraculous da Cabra e ao poder Genesis.'
  WHEN 'cao' THEN 'Kwami da Adoração. Vinculado ao Miraculous do Cão e ao poder Fetch.'
  WHEN 'galo' THEN 'Kwami da Pretensão. Vinculado ao Miraculous do Galo e ao poder Sublimation.'
  ELSE knowledge END
WHERE slug IN ('joaninha','gato','raposa','tartaruga','abelha','cavalo','serpente','coelho','dragao','macaco','porco','pavao','borboleta','tigre','rato','boi','cabra','cao','galo');

COMMIT;
