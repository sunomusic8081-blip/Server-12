# Estado de verificação — MiraFriends SERVER

## Correções e recursos implementados

- Rotas sociais retornam `avatar_url` do autor em feed, busca de publicações, vídeos e posts de perfis públicos. A rota de perfil público retorna `avatar_url` e `banner_url`; as mídias são servidas com permissão de carregamento entre origens.
- Frontend usa a URL atual do servidor, normaliza URLs relativas/absolutas de mídia e carrega o cabeçalho do perfil mesmo quando a consulta de publicações falha.
- Conversas próprias de Mirax e Kwamis no servidor, com histórico, respostas de conversa, perfis de personalidade e base de conhecimento offline.
- Perguntas factuais consultam Wikipédia em português/inglês, Wiki Miraculous Fandom e pesquisa pública indexada que alcança diferentes sites Wiki; as respostas exibem fontes.
- Mirax usa leitura de voz do navegador; os Kwamis respondem somente por texto.
- Removida a necessidade de `MF_AI_*`, `KWAMI_AI_*` e `OPENAI_*`. A migration 006 adiciona as fontes ao histórico e completa conhecimentos offline dos Kwamis.
- Migrações aditivas existentes, uploads persistentes no PostgreSQL, controles de autenticação, perfis, lives e demais sistemas preservados.

## Verificações executadas

- `npm run check`: aprovado (sintaxe de todos os módulos JavaScript).
- `npm test`: 38 testes aprovados, 0 falhas e 1 ignorado. Os testes incluem respostas offline, conversas distintas, perguntas sociais versus factuais, contexto, fontes Wiki e retorno de avatares nas rotas sociais.
- `tsc --allowJs --checkJs false --noEmit --noResolve --jsx react --target ES2022 --module ESNext site-app.jsx`: aprovado para análise sintática do JSX.

## Ainda não verificado em ambiente real

- O build Vite completo não foi concluído neste ambiente: as dependências do frontend não estavam instaladas e a instalação npm não terminou por indisponibilidade/timeout de acesso ao registro.
- Migrações e consultas não foram executadas no Neon real, pois não foi fornecida a `DATABASE_URL`.
- Login, upload, perfil de outra conta, mídia e conversas não foram exercitados contra Render/Neon de produção.
- A pesquisa online depende de conectividade e disponibilidade das Wikis/pesquisa pública. Não existe um índice único que cubra literalmente todas as Wikis existentes.
- A leitura em voz alta depende do suporte a `SpeechSynthesis` e de uma voz em português instalada no navegador/aplicativo.
- O mecanismo conversacional é local e baseado em regras/contexto/recuperação; não é um grande modelo neural generativo.
