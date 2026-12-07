const test=require('node:test');
const assert=require('node:assert/strict');
const {isFactualQuestion,offlineFact,makeConversationalReply,buildSearchReply,createAiResponse}=require('./server-ai');

test('reconhece uma pergunta de conhecimento factual em português',()=>{
  assert.equal(isFactualQuestion('Quem é a protagonista de Miraculous?'),true);
});

test('base offline responde quem é a protagonista sem depender da Wiki',()=>{
  const fact=offlineFact('Quem é a protagonista de Miraculous?');
  assert.match(fact.answer,/Marinette Dupain-Cheng/);
  assert.match(fact.answer,/Ladybug/);
});

test('Kwamis iniciam conversa com mensagens e personalidades diferentes',()=>{
  const tikki=makeConversationalReply({message:'Oi!',kind:'kwami',kwamiSlug:'joaninha'});
  const plagg=makeConversationalReply({message:'Oi!',kind:'kwami',kwamiSlug:'gato'});
  assert.match(tikki,/Tikki|🐞|Oii/);
  assert.match(plagg,/Plagg|😼|E aí/);
  assert.notEqual(tikki,plagg);
});

test('Mirax conversa de forma natural para uma saudação sem acionar pesquisa',async()=>{
  const result=await createAiResponse({message:'Oi, tudo bem?',kind:'mirax'});
  assert.match(result.reply,/dia|conversar|bem/i);
  assert.equal(result.engine,'local-conversation');
  assert.deepEqual(result.sources,[]);
});

test('base offline complementa a ficha de um Kwami selecionado',()=>{
  const fact=offlineFact('Quem é Sass?',{slug:'serpente',name:'Sass',knowledge:'Kwami da Intuição, ligado ao Miraculous da Serpente.'});
  assert.match(fact.answer,/Kwami da Intuição/);
});


test('perguntas sociais não são enviadas como pesquisa factual',()=>{
  assert.equal(isFactualQuestion('Como você está?'),false);
  assert.equal(isFactualQuestion('Qual é seu nome?'),false);
  assert.equal(isFactualQuestion('Quem é a protagonista de Miraculous?'),true);
});

test('Mirax mantém a conversa contextual em perguntas de acompanhamento',()=>{
  const reply=makeConversationalReply({message:'Por que?',kind:'mirax',history:[{role:'assistant',content:'A cor roxa combina com o MiraFriends.'}]});
  assert.match(reply,/cor roxa/);
});

test('resultado Wiki apresenta primeiro um trecho de resposta e depois as fontes',()=>{
  const result=buildSearchReply('Quem é a personagem?',[
    {title:'Página Wiki',snippet:'Marinette é uma estudante que se transforma em Ladybug.',url:'https://example.org/wiki/Marinette',site:'example.org'},
    {title:'Outra página',snippet:'Outra referência.',url:'https://example.org/wiki/Ladybug',site:'example.org'}
  ],null);
  assert.match(result.reply,/Marinette é uma estudante/);
  assert.equal(result.sources.length,2);
});


test('uma saudação seguida de pergunta factual não esconde a pergunta',()=>{
  assert.equal(isFactualQuestion('Oi! Quem é a protagonista de Miraculous?'),true);
  assert.equal(isFactualQuestion('Oi, tudo bem?'),false);
});


test('perguntas sobre identidade do Mirax ficam no bate-papo, sem pesquisa',()=>{
  assert.equal(isFactualQuestion('Onde você mora?'),false);
  const reply=makeConversationalReply({message:'Onde você mora?',kind:'mirax'});
  assert.match(reply,/MiraFriends|digital/);
});
