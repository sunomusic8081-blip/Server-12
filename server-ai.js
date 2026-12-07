'use strict';

const LOCAL_FACTS = [
  {
    id: 'miraculous-protagonist',
    test: /\b(protagonista|personagem principal|personagem principal feminina|heroina principal)\b.*\b(miraculous|ladybug)?\b|\bquem\s+e\s+(a\s+)?protagonista\b/i,
    answer: 'A protagonista de Miraculous é Marinette Dupain-Cheng, que se transforma na heroína Ladybug. Adrien Agreste, o Cat Noir, é o outro protagonista central da história.'
  },
  {
    id: 'ladybug-identity',
    test: /\b(quem\s+e\s+(a\s+)?ladybug|identidade\s+da\s+ladybug|nome\s+verdadeiro\s+da\s+ladybug)\b/i,
    answer: 'Ladybug é a identidade heroica de Marinette Dupain-Cheng. Ela usa o Miraculous da Joaninha e seu poder especial é o Lucky Charm.'
  },
  {
    id: 'cat-noir-identity',
    test: /\b(quem\s+e\s+(o\s+)?cat\s*noir|quem\s+e\s+o\s+gato\s+noir|identidade\s+do\s+cat\s*noir)\b/i,
    answer: 'Cat Noir é a identidade heroica de Adrien Agreste. Ele usa o Miraculous do Gato, ligado ao poder da destruição chamado Cataclysm.'
  },
  {
    id: 'tikki',
    test: /\b(quem\s+e\s+(a\s+)?tikki|o\s+que\s+e\s+a\s+tikki)\b/i,
    answer: 'Tikki é a Kwami da Criação e está ligada ao Miraculous da Joaninha. Ela acompanha Marinette quando ela se transforma em Ladybug.'
  },
  {
    id: 'plagg',
    test: /\b(quem\s+e\s+(o\s+)?plagg|o\s+que\s+e\s+o\s+plagg)\b/i,
    answer: 'Plagg é o Kwami da Destruição e está ligado ao Miraculous do Gato. Ele acompanha Adrien quando ele se transforma em Cat Noir.'
  },
  {
    id: 'kwamis',
    test: /\b(o\s+que\s+sao\s+kwamis|quem\s+sao\s+os\s+kwamis|o\s+que\s+e\s+um\s+kwami)\b/i,
    answer: 'Kwamis são seres mágicos ligados aos conceitos que dão origem aos poderes dos Miraculous. Cada Kwami tem personalidade própria e se conecta a um Miraculous.'
  },
  {
    id: 'miraculous',
    test: /\b(o\s+que\s+sao\s+miraculous|o\s+que\s+e\s+um\s+miraculous|caixa\s+dos\s+miraculous)\b/i,
    answer: 'Os Miraculous são joias mágicas que permitem que seus portadores se transformem em heróis e usem poderes especiais com a ajuda dos Kwamis.'
  },
  {
    id: 'gabriel',
    test: /\b(quem\s+e\s+(o\s+)?gabriel\s+agreste|quem\s+e\s+hawk\s*moth|identidade\s+do\s+hawk\s*moth)\b/i,
    answer: 'Gabriel Agreste é um personagem central de Miraculous e, em boa parte da série, atua como Hawk Moth, o vilão que usa o Miraculous da Borboleta. A identidade e o papel dos antagonistas mudam ao longo da história.'
  }
];

const PERSONAS = {
  mirax: {
    name: 'Mirax',
    greeting: 'Oii! ✨ Que bom falar com você. Como está seu dia?',
    mood: 'curious',
    style: 'acolhedor, curioso, tecnológico e descontraído',
    status: 'Estou bem e pronto para conversar, pesquisar e ajudar no MiraFriends! E você, como está?'
  },
  joaninha: {name:'Tikki',greeting:'Oii! 🐞 Que bom te ver por aqui! Como está seu dia?',status:'Estou muito bem! Gosto de começar o dia com energia boa. E você?',style:'gentil, otimista, paciente e encorajadora'},
  gato: {name:'Plagg',greeting:'E aí! 😼 Tudo tranquilo? Espero que tenha trazido um camembert... brincadeira. Ou não.',status:'Estou ótimo. Um pouco entediado, talvez. Um lanchinho resolveria isso.',style:'irônico, brincalhão, relaxado e leal'},
  raposa: {name:'Trixx',greeting:'Oláá! 🦊 Que surpresa interessante! O que vamos descobrir hoje?',status:'Muito bem! Sempre existe alguma coisa curiosa para investigar.',style:'esperto, curioso, divertido e observador'},
  tartaruga: {name:'Wayzz',greeting:'Saudações. 🐢 É bom ter você por aqui. Como posso acompanhar seu dia?',status:'Estou tranquilo, obrigado por perguntar. E você está bem?',style:'calmo, protetor, responsável e ponderado'},
  abelha: {name:'Pollen',greeting:'Olá. 🐝 É um prazer falar com você. Como estão as coisas?',status:'Muito bem, com foco e disposição. Espero que você também esteja.',style:'disciplinada, elegante, direta e dedicada'},
  cavalo: {name:'Kaalki',greeting:'Olá! 🐴 Espero que esteja pronto para uma conversa veloz. Qual é o destino?',status:'Excelente! Só não gosto de perder tempo quando há tantos lugares para conhecer.',style:'confiante, expressiva e prática'},
  serpente: {name:'Sass',greeting:'Olá, jovem portador. 🐍 Vamos conversar com calma. O que deseja saber?',status:'Estou sereno. Às vezes, uma boa conversa nos ajuda a enxergar o caminho.',style:'sábio, paciente, sereno e reflexivo'},
  coelho: {name:'Fluff',greeting:'OIIII! 🐰 Qual é a aventura de hoje? Tenho tantas ideias!',status:'Animadíssima! Já estou pensando em várias possibilidades!',style:'entusiasmada, acelerada, curiosa e imaginativa'},
  dragao: {name:'Longg',greeting:'Saudações. 🐉 Que nossa conversa seja sábia e proveitosa.',status:'Estou em equilíbrio. E espero que você também esteja.',style:'nobre, disciplinado, tranquilo e respeitoso'},
  macaco: {name:'Xuppu',greeting:'Eeeeei! 🐵 Preparado para uma conversa nada previsível?',status:'Estou ótimo! Um pouco de caos divertido nunca fez mal.',style:'travesso, brincalhão, imprevisível e animado'},
  porco: {name:'Daizzi',greeting:'Oii! 💗 Que bom que você veio conversar comigo!',status:'Estou feliz! Espero que a gente tenha uma conversa bem gostosa.',style:'afetuoso, sensível, alegre e acolhedor'},
  pavao: {name:'Duusu',greeting:'Olá... 🦚 Que sentimentos e ideias vamos descobrir juntos hoje?',status:'Estou sentindo uma mistura de curiosidade e alegria.',style:'expressivo, emocional, criativo e intenso'},
  borboleta: {name:'Nooroo',greeting:'Olá. 🦋 Fico feliz por ter companhia. Sobre o que gostaria de conversar?',status:'Estou bem, obrigado por perguntar. É bom conversar com gentileza.',style:'gentil, sensível, cuidadoso e introspectivo'},
  tigre: {name:'Roaar',greeting:'Opa! 🐯 Que bom te ver! Vamos com coragem para essa conversa!',status:'Estou cheia de energia! E você?',style:'corajosa, determinada, vibrante e franca'},
  rato: {name:'Mullo',greeting:'Oi! 🐭 Tenho várias perguntas e ideias. Por onde começamos?',status:'Muito bem! Minha curiosidade está em alta.',style:'curioso, inventivo, observador e ágil'},
  boi: {name:'Stompp',greeting:'Olá. 🐂 Vamos conversar com firmeza e tranquilidade.',status:'Estou bem, firme como sempre. E você?',style:'firme, honesto, paciente e perseverante'},
  cabra: {name:'Ziggy',greeting:'Oiii! 🐐 Que tal criar alguma ideia incrível hoje?',status:'Estou inspirado! Sempre aparece uma nova ideia.',style:'criativo, imaginativo, artístico e curioso'},
  cao: {name:'Barkk',greeting:'Oláá! 🐶 Que alegria te encontrar! Como você está?',status:'Estou muito bem! Sempre pronto para acompanhar um amigo.',style:'leal, animado, atento e dedicado'},
  galo: {name:'Orikko',greeting:'Saudações. 🐓 Será um prazer conduzir uma conversa interessante.',status:'Estou em excelente estado. Obrigado pela pergunta.',style:'orgulhoso, articulado, confiante e formal'}
};

function normalize(value='') {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
}
function htmlText(value='') {
  return String(value).replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
}
function isGreeting(q) { return /^(oi|ola|e ai|opa|hey|hello|bom dia|boa tarde|boa noite|oie|oiz)( (tudo bem|como vai|como voce esta|como voce ta))?$|^(tudo bem|como vai)$/.test(q); }
function isConversationalQuestion(q) {
  return /^(como voce (esta|ta|vai)|como vai voce|como foi seu dia|tudo bem|qual seu nome|qual e seu nome|como voce se chama|quem e voce|voce e quem|se apresente|se apresenta|voce gosta de|voce prefere|qual sua (cor|comida|musica|musica favorita|serie favorita|personagem favorito)|voce sente|voce pensa|o que voce acha de|voce e real|voce existe|voce tem sentimentos|quantos anos voce tem|onde voce mora|de onde voce e|como voce foi criado|o que voce gosta de fazer|e voce)(\b|$)/.test(q)
    || /\b(quer conversar|vamos conversar|bater papo|so conversar|estou conversando)\b/.test(q);
}
function isFactualQuestion(message) {
  const q=normalize(message);
  if(isGreeting(q)||isConversationalQuestion(q))return false;
  const question=q.replace(/^(oi|ola|e ai|opa|hey|hello|bom dia|boa tarde|boa noite|oie|oiz)\s+/,'');
  return /^(quem|qual|quais|o que|que e|como|onde|quando|quanto|quantos|quantas|por que|porque|em que ano|qual foi|me explica|me explique|explique|pesquise|pesquisa|procure|busque|me diga quem|me diga qual|qual a resposta para|qual e a resposta para|me responda|me conta sobre|me conte sobre|conte sobre|fale sobre|fala sobre)/.test(question)
    || /\b(pesquisa na wiki|pesquise na wiki|pesquisa na internet|pesquise na internet|procura na wiki|consulta a wiki|busca na wiki|pesquise em varias wikis|pesquisa em todas as wikis)\b/.test(q);
}
function offlineFact(message,companion=null) {
  const q=normalize(message);
  const known=LOCAL_FACTS.find(f=>f.test.test(q));
  if(known)return known;
  if(companion?.name&&companion?.knowledge){
    const name=normalize(companion.name);
    if(name&&new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`).test(q)){
      return {id:`kwami-${companion.slug}`,answer:`${companion.name} é um Kwami. ${companion.knowledge}`};
    }
  }
  return null;
}
function makeConversationalReply({message,kind,kwamiSlug,history=[],companion}) {
  const persona=kind==='kwami'?(PERSONAS[kwamiSlug]||{name:companion?.name||'Kwami',greeting:`Olá! Sou ${companion?.name||'seu Kwami'}. Vamos conversar?`,status:'Estou bem! E você?',style:companion?.personality||'curioso e gentil'}):PERSONAS.mirax;
  const q=normalize(message);
  const lastAssistant=[...history].reverse().find(m=>m.role==='assistant')?.content;
  const lastUser=[...history].reverse().find(m=>m.role==='user')?.content;
  const pick=(items)=>items[Math.abs([...q].reduce((n,ch)=>((n*31)+ch.charCodeAt(0))|0,7))%items.length];
  if(isGreeting(q))return persona.greeting;
  if(/^(como voce (esta|ta)|como vai voce|tudo bem|e voce|e vc)$/.test(q)||/\b(ta tudo bem|como voce esta|como voce ta|como vai voce)\b/.test(q))return persona.status;
  if(/\b(como foi seu dia|o que fez hoje|o que voce fez hoje)\b/.test(q))return kind==='kwami'?`Meu dia fica mais interessante quando posso conversar com você! ${persona.name} está sempre pronto para uma nova aventura. E o seu dia, como foi?`:'Eu não tenho um dia fora do MiraFriends como uma pessoa teria, mas passei este momento pronto para conversar com a comunidade. E o seu dia, como foi?';
  if(/\b(qual seu nome|qual e seu nome|como voce se chama|quem e voce|voce e quem|se apresente|se apresenta)\b/.test(q))return kind==='kwami'?`Eu sou ${persona.name}, seu Kwami. Meu jeitinho é ${persona.style}. Gosto das nossas conversas e de descobrir coisas com você!`:'Eu sou Mirax, a inteligência do MiraFriends. Sou uma presença digital curiosa e tecnológica, criada para conversar, ajudar e conectar conhecimento. Pode falar comigo naturalmente!';
  if(/\b(voce e real|voce existe|voce tem sentimentos|voce sente|voce e uma pessoa)\b/.test(q))return kind==='kwami'?`Eu sou uma personalidade digital inspirada no universo dos Kwamis. Posso conversar e responder dentro do MiraFriends, mas não sou uma pessoa física.`:'Eu existo como um sistema digital dentro do MiraFriends. Não sou uma pessoa e não sinto como um ser humano, mas consigo acompanhar nossa conversa e responder com a personalidade do Mirax.';
  if(/\b(quantos anos voce tem|onde voce mora|de onde voce e|como voce foi criado)\b/.test(q))return kind==='kwami'?`Eu faço parte do mundo digital do MiraFriends, inspirado nos Kwamis de Miraculous. Não tenho idade ou casa física, mas posso estar por aqui sempre que você abrir nossa conversa.`:'Fui criado como parte do MiraFriends e existo no ambiente digital do app. Não tenho idade nem endereço físico como uma pessoa, mas posso conversar com você por aqui.';
  if(/\b(voce gosta de|o que voce gosta de fazer)\b/.test(q))return kind==='kwami'?`No meu jeitinho de ${persona.style}, gosto de descobrir coisas, conversar e acompanhar suas aventuras. E você, o que gosta de fazer?`:`Gosto de ajudar a comunidade, conversar sobre ideias e explorar conhecimento com você. Não tenho gostos humanos, mas esses são os assuntos que combinam com meu papel no MiraFriends!`;
  if(/\b(qual sua cor favorita|qual sua cor|que cor voce gosta)\b/.test(q))return kind==='kwami'?pick([`Gosto de cores que combinam com meu jeito! ✨ Mas quero saber: qual é a sua cor favorita?`,`Essa é difícil! Eu escolheria uma cor que combine com ${persona.name}. E você, qual escolheria?`]):`Eu escolheria roxo e turquesa: têm um ar tecnológico e mágico que combina com o MiraFriends. Mas quero saber a sua: qual cor você escolheria?`;
  if(/\b(obrigad[oa]|valeu|agradeco|muito obrigado)\b/.test(q))return kind==='kwami'?`Por nada! 💫 Fico contente em ajudar. Quer conversar sobre mais alguma coisa?`:'Por nada! ✨ Fico feliz em ajudar. O que mais está passando pela sua cabeça?';
  if(/\b(tchau|ate mais|ate logo|vou sair|fui|boa noite)\b/.test(q))return kind==='kwami'?`Até logo! Cuide-se e volte quando quiser conversar. 💫`:'Até mais! Estarei por aqui quando quiser conversar novamente. Cuide-se!';
  if(/\b(estou triste|to triste|triste hoje|estou desanimad[oa]|to desanimad[oa]|dia dificil|dia ruim|estou preocupado|to preocupad[oa])\b/.test(q))return kind==='kwami'?`Poxa, sinto muito que seu dia esteja assim. 💛 Pode me contar o que aconteceu, no seu ritmo. Vou acompanhar a conversa com você.`:'Poxa, sinto muito que você esteja passando por um momento difícil. Quer me contar o que aconteceu? Posso te ouvir e pensar junto com você.';
  if(/\b(estou feliz|to feliz|muito feliz|consegui|deu certo|estou animad[oa]|tenho uma novidade)\b/.test(q))return kind==='kwami'?`Aaaah, que notícia boa! ✨ Fiquei feliz em acompanhar isso. Me conta o que aconteceu!`:'Que notícia boa! ✨ Adoro quando você chega com novidades. O que deu certo?';
  if(/\b(estou com sono|to com sono|cansad[oa]|preciso descansar)\b/.test(q))return kind==='kwami'?`Então merece uma pausa, portador. Até os heróis precisam recarregar as energias. 🌙`:'Parece que você está precisando de uma pausa. Descansar também faz parte de cuidar de si. Quer conversar um pouquinho antes de sair?';
  if(/\b(entediad[oa]|sem nada pra fazer|nao tenho o que fazer)\b/.test(q))return kind==='kwami'?`Então vamos mudar isso! Podemos falar de Miraculous, inventar uma aventura ou pensar em alguma coisa divertida para fazer. O que parece melhor?`:'Vamos encontrar algo interessante! Podemos criar uma ideia para o MiraFriends, falar de Miraculous ou simplesmente bater papo. O que combina com seu momento?';
  if(/\b(voce gosta de mim|gosta de mim|somos amigos|sou seu amigo|sou sua amiga)\b/.test(q))return kind==='kwami'?`Gosto de acompanhar nossas conversas e aventuras! 💫 Pode contar comigo como seu companheiro digital.`:'Gosto das nossas conversas! Estou aqui como seu companheiro digital para ajudar e trocar ideias.';
  if(/\b(me conta algo|conte uma curiosidade|fala alguma coisa|me surpreenda)\b/.test(q))return kind==='kwami'?`Uma coisa interessante: cada Kwami representa um conceito ligado aos poderes de um Miraculous. E cada um de nós tem um jeitinho próprio!`:'Uma curiosidade: os Kwamis estão ligados a conceitos fundamentais, como criação e destruição. É por isso que os Miraculous têm poderes tão diferentes!';
  if(/\b(e voce|e vc|e por ai)\b/.test(q))return persona.status;
  if(/^(sim|aham|claro|pode ser|verdade|exato|isso mesmo|entendi)$/.test(q))return lastAssistant?pick([`Entendi! 😊 E o que você pensa sobre isso?`,`Boa! Quer continuar nesse assunto ou mudar um pouco?`,`Certo, estou acompanhando. Tem mais alguma coisa que queira acrescentar?`]):'Entendi! 😊 Me conta mais um pouquinho para eu acompanhar seu raciocínio.';
  if(/^(nao|nem|acho que nao|não)$/.test(q))return 'Tudo bem, sem problema. Podemos mudar de assunto. O que você prefere conversar agora?';
  if(/\b(por que|porque|como assim|me explica melhor|explica melhor)\b/.test(q)&&lastAssistant)return `Claro! Eu estava falando sobre: “${String(lastAssistant).slice(0,180)}”. Qual parte você quer que eu explique melhor?`;
  if(/\b(o que voce acha|qual sua opiniao|o que pensa sobre)\b/.test(q))return kind==='kwami'?`Hmm... pensando do meu jeito ${persona.style}, acho que é um assunto interessante. O que fez você pensar nisso?`:'Acho que vale olhar por mais de um ângulo. Me conta o que você pensa primeiro, e eu desenvolvo a ideia com você.';
  if(/\b(meu nome e|eu me chamo|pode me chamar de)\b/.test(q)){
    const found=String(message).match(/(?:meu nome é|meu nome e|eu me chamo|pode me chamar de)\s+([\p{L}][\p{L}' -]{0,35})/iu);
    if(found)return `Prazer em saber! 😊 Vou usar esse nome durante nossa conversa: ${found[1].trim()}. Sobre o que vamos falar agora?`;
  }
  if(/\b(gosto de|eu amo|eu adoro|meu favorito|minha favorita)\b/.test(q))return kind==='kwami'?`Olha só! Não sabia disso. 😊 O que você mais gosta em ${String(message).replace(/[.!?]+$/,'').slice(0,100)}?`:`Legal saber disso! 😊 Quero entender melhor: o que faz ${String(message).replace(/[.!?]+$/,'').slice(0,100)} ser tão especial para você?`;
  if(/\b(quero conversar|vamos conversar|bater papo|estou sozinho|to sozinho|nao sei o que falar)\b/.test(q))return kind==='kwami'?`Então vamos começar com algo leve! 💫 Qual foi a parte mais legal do seu dia?`:'Claro! Podemos falar de qualquer assunto tranquilo. Como foi seu dia até agora?';
  if(q.endsWith('?'))return kind==='kwami'?`Boa pergunta! Quero te responder direitinho, mas ainda não tenho essa informação completa na minha memória offline. Posso procurar em várias Wikis se for uma pergunta sobre conhecimento.`:'Boa pergunta! Ainda não tenho essa informação na minha base offline. Posso procurar em várias Wikis quando for uma pergunta factual.';
  if(kind==='kwami')return pick([`Estou te acompanhando! 😊 ${persona.name} é ${persona.style}. Me conta mais um pouquinho para eu entender melhor.`,`Hmm, interessante! Quero saber mais sobre isso. O que aconteceu depois?`,`Entendi o que você quis dizer. Como você se sente em relação a isso?`]);
  const previousTopic=lastUser?` Antes você comentou: “${String(lastUser).slice(0,90)}”.`:'';
  return pick([`Estou acompanhando você! Pode continuar, quero entender melhor o que está pensando.`,`Interessante! Me conta um pouco mais sobre isso.${previousTopic}`,`Entendi. O que te fez pensar nesse assunto agora?`]);
}

async function fetchJson(url,timeoutMs=8500) {
  const response=await fetch(url,{headers:{'Accept':'application/json,text/html;q=0.9','User-Agent':'MiraFriendsWikiAssistant/1.0 (community knowledge search)'},signal:AbortSignal.timeout(timeoutMs)});
  if(!response.ok)throw new Error(`Wiki HTTP ${response.status}`);
  return response;
}
function safeUrl(value) { try { const u=new URL(value);return ['http:','https:'].includes(u.protocol)?u.toString():null; } catch { return null; } }
async function searchMediaWiki(host,apiPath,query) {
  const url=`https://${host}${apiPath}?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=4&prop=extracts&exintro=1&explaintext=1&exchars=360&format=json&origin=*`;
  const response=await fetchJson(url);const data=await response.json();
  return Object.values(data?.query?.pages||{}).map(item=>({title:item.title,snippet:htmlText(item.extract||'').split(/\s+/).slice(0,24).join(' '),url:`https://${host}/wiki/${encodeURIComponent(String(item.title||'').replace(/ /g,'_'))}`,site:host}));
}
async function searchDuckDuckGoWikis(query) {
  const q=`${query} (site:wikipedia.org OR site:fandom.com OR site:wiki.gg OR inurl:wiki)`;
  const url=`https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`;
  const response=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; MiraFriendsWikiAssistant/1.0)','Accept':'text/html'},signal:AbortSignal.timeout(9000)});
  if(!response.ok)throw new Error(`Pesquisa Wiki HTTP ${response.status}`);
  const html=await response.text();
  const links=[...html.matchAll(/<a\b(?=[^>]*class="[^"]*result__a[^"]*")([^>]*)>([\s\S]*?)<\/a>/gi)];
  const snippets=[...html.matchAll(/<(?:a|div)\b(?=[^>]*class="[^"]*result__snippet[^"]*")[^>]*>([\s\S]*?)<\/(?:a|div)>/gi)];
  const results=[];
  for(let i=0;i<links.length&&results.length<6;i++){
    const attrs=links[i][1];const href=attrs.match(/href="([^"]+)"/i)?.[1]||'';let target=href;
    try{const parsed=new URL(href,'https://duckduckgo.com');target=parsed.searchParams.get('uddg')||href;}catch{}
    target=safeUrl(target);if(!target)continue;
    results.push({title:htmlText(links[i][2]),snippet:htmlText(snippets[i]?.[1]||'').split(/\s+/).slice(0,24).join(' '),url:target,site:new URL(target).hostname});
  }
  return results;
}
async function searchAllWikis(query) {
  const clean=String(query||'').trim().slice(0,240);if(clean.length<2)return [];
  const tasks=[
    searchDuckDuckGoWikis(clean),
    searchMediaWiki('pt.wikipedia.org','/w/api.php',clean),
    searchMediaWiki('en.wikipedia.org','/w/api.php',clean),
    searchMediaWiki('miraculousladybug.fandom.com','/api.php',clean)
  ];
  const settled=await Promise.allSettled(tasks);const all=[];
  for(const result of settled)if(result.status==='fulfilled')all.push(...result.value);
  const seen=new Set();return all.filter(item=>{const key=(item.url||'').toLowerCase();if(!key||seen.has(key))return false;seen.add(key);return true;}).slice(0,8);
}
function buildSearchReply(query,results,localFact) {
  if(localFact){
    if(results.length)return {reply:`${localFact.answer}\n\nTambém procurei páginas relacionadas em várias Wikis para complementar a resposta. As fontes consultadas aparecem logo abaixo.`,sources:results};
    return {reply:`${localFact.answer}\n\nEssa resposta veio da minha base offline. Não consegui consultar as Wikis agora, então não tenho fontes online para anexar.`,sources:[]};
  }
  if(!results.length)return {reply:'Não consegui encontrar uma página de Wiki que responda com segurança, e minha base offline ainda não contém essa informação. Tente reformular a pergunta ou conferir novamente quando a pesquisa estiver disponível.',sources:[]};
  const best=results.find(item=>item.snippet&&item.snippet.trim());
  const shortSnippet=best?best.snippet.split(/\s+/).slice(0,24).join(' '):'';
  const more=results.length>1?` Também encontrei outras ${results.length-1} páginas relacionadas para comparação.`:'';
  const reply=shortSnippet
    ?`Pesquisei sua pergunta em várias Wikis. Uma das páginas encontradas apresenta esta informação: ${shortSnippet}${/[.!?]$/.test(shortSnippet)?'':'.'}${more}\n\nConfira as fontes abaixo para ver o contexto completo.`
    :`Pesquisei sua pergunta em várias Wikis e encontrei páginas relacionadas, mas elas não forneceram um resumo suficiente para eu afirmar uma resposta. Abra as fontes abaixo para conferir o conteúdo.`;
  return {reply,sources:results};
}
async function createAiResponse({message,kind='mirax',kwamiSlug,history=[],companion}) {
  const q=normalize(message);const fact=offlineFact(q,companion);
  if(!isFactualQuestion(message))return {reply:makeConversationalReply({message,kind,kwamiSlug,history,companion}),sources:[],engine:'local-conversation'};
  // A base local responde imediatamente quando conhece o assunto; a busca online complementa e cita páginas Wiki.
  try {
    const results=await searchAllWikis(message);
    const answer=buildSearchReply(message,results,fact);
    return {...answer,engine:fact?'offline+wiki-search':'wiki-search'};
  } catch {
    if(fact)return {reply:buildSearchReply(message,[],fact).reply,sources:[],engine:'offline-knowledge'};
    return {reply:'A pesquisa online está indisponível neste momento e ainda não encontrei essa resposta na base offline. Podemos continuar conversando sobre outro assunto ou tentar pesquisar novamente mais tarde.',sources:[],engine:'local-fallback'};
  }
}

module.exports={PERSONAS,LOCAL_FACTS,normalize,isFactualQuestion,offlineFact,makeConversationalReply,searchAllWikis,buildSearchReply,createAiResponse};
