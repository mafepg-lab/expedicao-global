'use strict';

// Todos os dados abaixo descrevem uma situação fictícia e não são recomendações.
const concepts = [
  {
    id: 'cota', name: 'Cota', title: 'Uma parte de um conjunto',
    lead: 'Uma cota é uma parte de uma estrutura de investimento. Ela representa uma participação conforme as regras e os documentos daquela estrutura.',
    analogy: 'Imagine um bolo dividido em 100 fatias iguais: uma fatia ajuda a visualizar uma parte do todo.',
    example: 'Se uma estrutura fictícia tiver 100 cotas iguais, 2 cotas representam 2 dessas partes.',
    limit: 'Uma cota não é um pedaço físico dos ativos. Seus direitos, custos e condições dependem dos documentos; o valor pode mudar.',
    question: 'Se você tem 2 de 100 cotas iguais, o que elas representam?',
    options: ['Uma participação de 2 partes em 100, conforme as regras da estrutura.', 'A garantia de receber 2% de lucro todos os meses.', 'Dois ativos específicos que são seus diretamente.'],
    correct: 0, explain: 'A cota representa uma participação. Ela não promete lucro nem significa que você possua diretamente dois ativos específicos.',
    extra: 'Volte à imagem das fatias: ela mostra partes do conjunto, mas os direitos reais estão nos documentos.'
  },
  {
    id: 'tokenizacao', name: 'Tokenização', title: 'A cota ganha uma representação digital',
    lead: 'Tokenização é representar algo por um token: um registro digital que, neste exemplo, está ligado a uma cota em uma rede blockchain.',
    analogy: 'Pense em um ingresso digital: ele representa uma entrada, mas não é o espetáculo em si.',
    example: 'A cota fictícia de uma pessoa pode ser representada por um token registrado em uma rede.',
    limit: 'O token, sozinho, não comprova que o patrimônio existe nem garante seus direitos. É preciso verificar documentos, responsabilidades e estrutura.',
    question: 'O que o token de uma cota garante sozinho?',
    options: ['Que o investimento nunca terá prejuízo.', 'Que o patrimônio existe e será pago em qualquer situação.', 'Nenhuma dessas garantias: direitos e patrimônio precisam ser verificados.'],
    correct: 2, explain: 'O token é uma representação digital. Ele não substitui a verificação do patrimônio, do emissor e dos direitos.',
    extra: 'Como no ingresso, o registro representa algo, mas não prova por si só que o evento acontecerá.'
  },
  {
    id: 'carteira', name: 'Carteira', title: 'Quem pode autorizar movimentações?',
    lead: 'Uma carteira digital ajuda a acessar e movimentar tokens usando chaves. Dependendo do serviço, a própria pessoa ou um custodiante controla essas chaves.',
    analogy: 'É parecida com um chaveiro: as chaves permitem abrir portas e autorizar ações.',
    example: 'Em um serviço fictício, uma pessoa usa sua carteira para autorizar a transferência de um token.',
    limit: 'Não é um cofre mágico: perda de acesso, golpe ou falha do custodiante podem causar problemas. A forma de recuperação depende do serviço.',
    question: 'Qual pergunta faz sentido sobre uma carteira?',
    options: ['Quem controla as chaves e como recuperar o acesso?', 'A carteira impede qualquer golpe?', 'Ela garante que o preço da cota vai subir?'],
    correct: 0, explain: 'É essencial entender quem controla as chaves, quem cuida da custódia e o que acontece se o acesso for perdido.',
    extra: 'Um chaveiro só ajuda se você souber quem guarda as chaves e como lidar com a perda delas.'
  },
  {
    id: 'registro', name: 'Registro', title: 'Um histórico que pode ser conferido',
    lead: 'Um registro em blockchain pode mostrar saldos e movimentações de tokens entre endereços, de acordo com as características da rede.',
    analogy: 'Imagine um livro de registros compartilhado, em que movimentações podem ser conferidas por quem tem acesso.',
    example: 'No nosso cenário, o histórico pode mostrar que um token passou de um endereço para outro.',
    limit: 'O registro não comprova sozinho a identidade do titular, a existência do patrimônio ou a qualidade do investimento. Redes podem ter diferentes regras de acesso.',
    question: 'O que um registro de movimentação pode mostrar?',
    options: ['Uma transferência entre endereços, conforme as regras da rede.', 'Que o patrimônio existe e a aplicação é adequada para qualquer pessoa.', 'Que o valor da cota nunca vai cair.'],
    correct: 0, explain: 'Um histórico pode mostrar movimentações. Ele não garante a qualidade, o preço nem o patrimônio fora da rede.',
    extra: 'Um livro de registros pode contar o que foi anotado; ele não confirma sozinho tudo o que ocorre fora dele.'
  },
  {
    id: 'risco', name: 'Risco', title: 'O que pode acontecer pelo caminho?',
    lead: 'Risco é a possibilidade de o resultado ser diferente do esperado, inclusive com perda. Uma cota internacional pode ser afetada pelo ativo, pelo câmbio e por outros fatores.',
    analogy: 'Como uma viagem, o percurso pode mudar: olhar o mapa ajuda, mas não controla o clima.',
    example: 'Se o valor em dólar ficar igual e o dólar cair frente ao real, o valor em reais pode diminuir.',
    limit: 'Riscos também incluem dificuldades para resgatar, falhas operacionais, golpes e problemas de quem emite ou guarda os ativos. Uma tecnologia não os elimina.',
    question: 'Se o preço da cota em dólar ficar igual e o dólar cair em reais, o saldo em reais pode cair?',
    options: ['Sim. A mudança do câmbio pode reduzir o valor em reais.', 'Não. Um registro em blockchain impede essa perda.', 'Não. Investimentos em dólar sempre sobem em reais.'],
    correct: 0, explain: 'Sim. O câmbio afeta a conversão para reais. O registro em blockchain não impede perdas de mercado ou cambiais.',
    extra: 'Separe as três coisas: preço do ativo, câmbio e registro. O registro não controla os outros dois.'
  }
];

const before = [
  {topic:'cota', q:'Em uma estrutura de investimento, o que pode representar uma cota?', options:['Uma participação em uma estrutura, conforme suas regras.','Um lucro garantido em todo mês.','Ainda não sei.'], correct:0},
  {topic:'tokenizacao', q:'Um token associado a uma cota, por si só, comprova que o patrimônio existe?', options:['Sim, sempre comprova.','Não. A representação digital não basta para essa verificação.','Ainda não sei.'], correct:1},
  {topic:'carteira', q:'Qual é uma função de uma carteira digital nesse contexto?', options:['Ajudar a acessar e autorizar movimentações de tokens.','Impedir todo tipo de golpe.','Ainda não sei.'], correct:0},
  {topic:'registro', q:'O que um registro de movimentação em uma rede pode mostrar?', options:['Uma movimentação entre endereços, conforme a rede.','Que o investimento é seguro e apropriado para todos.','Ainda não sei.'], correct:0},
  {topic:'risco', q:'Se uma cota mantém o preço em dólar, seu valor em reais pode cair?', options:['Não, pois o preço em dólar não mudou.','Sim, se o dólar cair em relação ao real.','Ainda não sei.'], correct:1}
];
const after = [
  {topic:'cota', q:'Uma pessoa tem uma cota em uma estrutura fictícia. O que ela deve conferir para entender sua participação?', options:['Os direitos e as condições nos documentos da estrutura.','A garantia de um lucro mensal fixo.','Ainda não sei.'], correct:0},
  {topic:'tokenizacao', q:'O que é necessário além de observar um token para entender uma cota tokenizada?', options:['Nada: o token prova tudo sozinho.','Verificar o patrimônio, os documentos e os responsáveis.','Ainda não sei.'], correct:1},
  {topic:'carteira', q:'Ao usar uma carteira para movimentar tokens, o que é importante entender?', options:['Quem controla as chaves e o que acontece se o acesso for perdido.','Que a carteira elimina o risco de golpes.','Ainda não sei.'], correct:0},
  {topic:'registro', q:'Uma transferência aparece em blockchain. O que essa informação, sozinha, permite afirmar?', options:['Que houve um registro de movimentação, conforme as regras da rede.','Que o investimento é seguro e que seu patrimônio existe.','Ainda não sei.'], correct:0},
  {topic:'risco', q:'Uma cota vale a mesma quantia em dólar, mas o dólar fica mais barato em reais. O que pode acontecer com o valor em reais?', options:['Pode cair; o registro não impede essa perda.','Não pode cair, pois blockchain protege o preço.','Ainda não sei.'], correct:0}
];

const profileQuestions = [
  {q:'Quando você imagina uma oscilação no valor de algo que guardou, como tende a reagir?', options:['Prefiro pouca oscilação, mesmo sem saber o resultado futuro.','Consigo lidar com alguma oscilação se entender o contexto.','Aceito oscilações maiores, sabendo que pode haver perdas.']},
  {q:'Quando você imagina precisar desse dinheiro?', options:['Em breve ou não sei ao certo.','Daqui a alguns anos.','Daqui a muitos anos.']},
  {q:'Qual frase se aproxima mais do seu objetivo de aprendizagem?', options:['Entender como preservar acesso ao dinheiro.','Entender um equilíbrio entre objetivos e riscos.','Entender possibilidades de longo prazo e suas perdas possíveis.']}
];

const stages = ['Diagnóstico','Cinco conceitos','Seu perfil','Simulação','O que ficou'];
const state = {phase:'welcome', index:0, pre:[], post:[], lessonAnswers:{}, mistakes:{}, selected:null, feedback:null, profile:[null,null,null], scenario:0, teachback:'', startedAt:null, finishedAt:null};
const screen = document.querySelector('#screen');
const welcome = document.querySelector('#welcome');
const journey = document.querySelector('#journey');
const main = document.querySelector('#conteudo');

function phaseInfo() {
  if (state.phase === 'pre') return {step:0, text:`Diagnóstico · pergunta ${state.index + 1} de 5`, progress: 3 + state.index * 3};
  if (state.phase === 'bridge') return {step:1, text:'Sua trilha começa agora', progress:18};
  if (state.phase === 'lesson') return {step:1, text:`Cinco conceitos · ${state.index + 1} de 5`, progress:20 + state.index * 8};
  if (state.phase === 'profile') return {step:2, text:'Seu perfil · uma reflexão', progress:62};
  if (state.phase === 'simulation') return {step:3, text:'Simulação · cenários fictícios', progress:72};
  if (state.phase === 'post') return {step:4, text:`Verificação final · pergunta ${state.index + 1} de 5`, progress:80 + state.index * 4};
  return {step:4, text:'Sua jornada está completa', progress:100};
}
function renderFrame() {
  const info = phaseInfo();
  document.querySelector('#step-label').textContent = info.text;
  document.querySelector('#progress-text').textContent = `Progresso aproximado: ${info.progress}%`;
  document.querySelector('#progress-fill').style.width = `${info.progress}%`;
  document.querySelector('#step-list').innerHTML = stages.map((label,i)=>`<li class="${i === info.step ? 'active' : i < info.step ? 'done' : ''}"><span class="step-dot">${i < info.step ? '✓' : i + 1}</span><span>${label}</span></li>`).join('');
}
function lina(text) { return `<div class="lina-line"><span class="lina-icon" aria-hidden="true">L</span><p><strong>LINA EXPLICA</strong>${text}</p></div>`; }
function choices(name, options, selected, prefix) {
  return `<div class="choices">${options.map((option,i)=>`<label class="choice"><input type="radio" name="${name}" value="${i}" ${selected === i ? 'checked' : ''}><span>${prefix ? `<strong>${String.fromCharCode(65+i)}.</strong> ` : ''}${option}</span></label>`).join('')}</div>`;
}
function actionButton(label, id, disabled = false) { return `<div class="actions"><span class="quiet">Sem pressa: escolha a resposta que fizer sentido para você.</span><div class="actions-right"><button class="button button-primary" type="button" id="${id}" ${disabled ? 'disabled' : ''}>${label}</button></div></div>`; }
function moveToTop() { main.focus({preventScroll:true}); window.scrollTo({top:0,behavior:'auto'}); }
function show(html, focus = true) { screen.innerHTML = html; renderFrame(); if (focus) moveToTop(); }
function selectChoice(name, callback) { screen.querySelectorAll(`input[name="${name}"]`).forEach(input => input.addEventListener('change', e => callback(Number(e.target.value)))); }

function renderAssessment(kind) {
  const items = kind === 'pre' ? before : after;
  const item = items[state.index];
  const responses = kind === 'pre' ? state.pre : state.post;
  const selected = Number.isInteger(responses[state.index]) ? responses[state.index] : null;
  const title = kind === 'pre' ? 'Vamos começar de onde você está.' : 'O que ficou da jornada?';
  const lead = kind === 'pre' ? 'Cinco perguntas rápidas para entender o ponto de partida. Pode escolher “ainda não sei”. O resultado aparece no final.' : 'Agora, responda a cinco perguntas parecidas com as do início. Depois você verá seu antes e depois.';
  show(`<span class="pill">${kind === 'pre' ? 'ANTES DE APRENDER' : 'DEPOIS DE APRENDER'}</span><h2>${title}</h2><p class="screen-lead">${lead}</p><p class="question-count">PERGUNTA ${state.index+1} DE 5</p><h3 class="question-title">${item.q}</h3>${choices('assessment',item.options,selected,true)}${actionButton(state.index === 4 ? 'Continuar' : 'Próxima pergunta','assessment-next',selected === null)}`);
  selectChoice('assessment', value => {responses[state.index] = value; screen.querySelector('#assessment-next').disabled = false;});
  screen.querySelector('#assessment-next').addEventListener('click',()=>{
    if (!Number.isInteger(responses[state.index])) return;
    if (state.index < 4) { state.index++; renderAssessment(kind); }
    else if (kind === 'pre') { state.phase = 'bridge'; state.index=0; renderBridge(); }
    else { state.phase='results'; state.finishedAt=Date.now(); renderResults(); }
  });
}
function renderBridge() {
  show(`<span class="pill">DIAGNÓSTICO CONCLUÍDO</span><h2>Boa! Vamos por partes.</h2><p class="screen-lead">Agora você vai conhecer cinco ideias, com uma comparação, um exemplo e um limite para cada uma.</p>${lina('Você não precisa acertar de primeira. Se uma resposta não fizer sentido, eu explico de outro jeito.')}
    <div class="example-grid"><div class="example-card"><h3>Você vai descobrir</h3><p>O que uma cota tokenizada representa e o que ela não garante.</p></div><div class="example-card"><h3>Ao final</h3><p>Você verá suas respostas de antes e depois e poderá explicar com suas palavras.</p></div></div>
    <div class="actions"><div class="actions-right"><button id="begin-lessons" class="button button-primary" type="button">Conhecer os conceitos</button></div></div>`);
  screen.querySelector('#begin-lessons').addEventListener('click',()=>{state.phase='lesson';state.index=0;state.selected=null;state.feedback=null;renderLesson();});
}
function renderLesson(focus = true) {
  const c = concepts[state.index];
  const feedback = state.feedback === null ? '' : `<div class="feedback ${state.feedback ? 'good' : 'retry'}" role="status"><strong>${state.feedback ? 'Isso mesmo!' : 'Quase lá. Vamos olhar de outro jeito:'}</strong><p>${state.feedback ? c.explain : c.extra}</p></div>`;
  show(`<span class="pill">CONCEITO ${state.index+1} DE 5 · ${c.name.toUpperCase()}</span><h2>${c.title}</h2><p class="screen-lead">${c.lead}</p>
    <div class="analogy"><span class="analogy-label">UMA COMPARAÇÃO</span><p>${c.analogy}</p></div>
    <div class="example-grid"><div class="example-card"><h3>Um exemplo</h3><p>${c.example}</p></div><div class="example-card"><h3>Onde a comparação termina</h3><p>${c.limit}</p></div></div>
    <div class="quiz-box"><p class="small-label">CONFIRA O QUE ENTENDEU</p><h3 class="question-title">${c.question}</h3>${choices('lesson',c.options,state.selected,false)}${feedback}</div>
    <div class="actions"><span class="quiet">Escolha e confira a resposta.</span><div class="actions-right">${state.feedback === true ? `<button class="button button-primary" type="button" id="lesson-next">${state.index===4 ? 'Continuar' : 'Próximo conceito'}</button>` : `<button class="button button-primary" type="button" id="lesson-check" ${state.selected===null ? 'disabled' : ''}>Conferir resposta</button>`}</div></div>`,focus);
  selectChoice('lesson', value=>{state.selected=value; state.feedback=null; screen.querySelector('.feedback')?.remove(); screen.querySelector('#lesson-check')?.removeAttribute('disabled'); if(!screen.querySelector('#lesson-check')) { renderLesson(false); screen.querySelector(`input[name="lesson"][value="${value}"]`)?.focus({preventScroll:true}); }});
  const check = screen.querySelector('#lesson-check');
  if(check) check.addEventListener('click',()=>{if(state.selected===null)return;state.feedback=state.selected===c.correct;state.lessonAnswers[c.id]=state.selected;if(!state.feedback)state.mistakes[c.id]=(state.mistakes[c.id]||0)+1;renderLesson(false);screen.querySelector('.feedback')?.scrollIntoView({block:'nearest'});});
  const next = screen.querySelector('#lesson-next');
  if(next) next.addEventListener('click',()=>{state.selected=null;state.feedback=null;if(state.index<4){state.index++;renderLesson();}else{state.phase='profile';state.index=0;renderProfile();}});
}
function profileDescription() {
  const tolerance = ['Você prefere pouca oscilação.', 'Você aceita alguma oscilação se entender o contexto.', 'Você aceita oscilações maiores, sabendo que pode haver perdas.'][state.profile[0]];
  const horizon = ['Você imagina precisar do dinheiro em breve ou ainda não sabe quando.', 'Você imagina precisar do dinheiro daqui a alguns anos.', 'Você imagina precisar do dinheiro daqui a muitos anos.'][state.profile[1]];
  const objective = ['Sua prioridade de aprendizagem é entender o acesso ao dinheiro.', 'Sua prioridade de aprendizagem é entender o equilíbrio entre objetivos e riscos.', 'Sua prioridade de aprendizagem é entender o longo prazo e as perdas possíveis.'][state.profile[2]];
  return `${tolerance} ${horizon} ${objective}`;
}
function renderProfile(focus = true) {
  const complete = state.profile.every(Number.isInteger);
  show(`<span class="pill">RISCO E PERFIL</span><h2>Antes de escolher, olhe para você.</h2><p class="screen-lead">Objetivo, prazo e como você se sente com perdas ajudam a entender os riscos que pode enfrentar.</p>${lina('Estas perguntas são apenas uma reflexão educativa. Elas não classificam seu perfil de investidor nem indicam um produto.')}
    ${profileQuestions.map((item,i)=>`<div class="profile-block"><fieldset><legend>${i+1}. ${item.q}</legend>${choices(`profile-${i}`,item.options,state.profile[i],false)}</fieldset></div>`).join('')}
    <div id="profile-result" class="profile-result" role="status" ${complete?'':'hidden'}><strong>Seu ponto de reflexão</strong><p>${complete ? `${profileDescription()} Isso pode mudar com sua situação. Um perfil formal exige uma avaliação apropriada e mais informações.` : ''}</p></div>
    <div class="actions"><span class="quiet">Suas respostas ficam apenas nesta aba.</span><div class="actions-right"><button id="profile-next" class="button button-primary" type="button" ${complete?'':'disabled'}>Explorar cenários</button></div></div>`,focus);
  profileQuestions.forEach((_,i)=>selectChoice(`profile-${i}`,value=>{state.profile[i]=value;const done=state.profile.every(Number.isInteger);screen.querySelector('#profile-next').disabled=!done;const result=screen.querySelector('#profile-result');result.hidden=!done;if(done)result.querySelector('p').textContent=`${profileDescription()} Isso pode mudar com sua situação. Um perfil formal exige uma avaliação apropriada e mais informações.`;}));
  screen.querySelector('#profile-next').addEventListener('click',()=>{if(!state.profile.every(Number.isInteger))return;state.phase='simulation';renderSimulation();});
}
const scenarios = [
  {name:'Cota sobe, dólar cai', heading:'Cota +20% em dólar; dólar −20% em reais', detail:'Uma cota fictícia sobe de US$ 10 para US$ 12, enquanto o dólar passa de R$ 5 para R$ 4. Em reais, a parte em dólar termina em 96% do valor inicial.', factor:0.96},
  {name:'Cota cai, dólar sobe', heading:'Cota −10% em dólar; dólar +30% em reais', detail:'Uma cota fictícia cai de US$ 10 para US$ 9, enquanto o dólar passa de R$ 5 para R$ 6,50. Em reais, a parte em dólar termina em 117% do valor inicial.', factor:1.17},
  {name:'Preciso resgatar antes', heading:'E se houver prazo para o resgate?', detail:'Imagine que a parte em dólar tenha um prazo de resgate e a pessoa precise do dinheiro antes. Ela pode não conseguir resgatar quando deseja; as regras e eventuais custos dependem da estrutura.', factor:null}
];
function brl(n){return n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
function renderSimulation(focus=true) {
  const s = scenarios[state.scenario];
  const amounts = s.factor === null ? null : [1000,1000*(0.5+0.5*s.factor),1000*s.factor];
  const bars = amounts ? `<div class="result-bars">${['Tudo em real','Meio a meio','Tudo em dólar'].map((label,i)=>`<div class="bar-row"><span>${label}</span><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:${Math.min(100,amounts[i]/1300*100)}%"></div></div><strong>${brl(amounts[i])}</strong></div>`).join('')}</div>` : `<p class="warning">Aqui não há valor final calculado: o ponto é que o prazo e a liquidez podem limitar o acesso, mesmo quando existe um registro digital.</p>`;
  show(`<span class="pill pill-coral">LABORATÓRIO FICTÍCIO</span><h2>Um cenário, três caminhos.</h2><p class="screen-lead">Veja como dividir entre dois exemplos pode mudar o resultado de um cenário. Os números foram inventados.</p>
    <p class="small-label">ESCOLHA UM CENÁRIO</p><div class="scenario-options">${scenarios.map((x,i)=>`<button type="button" class="scenario-button" data-scenario="${i}" aria-pressed="${i===state.scenario}">${x.name}</button>`).join('')}</div>
    <div class="scenario-panel"><h3>${s.heading}</h3><p>${s.detail}</p>${bars}</div>
    <p class="source-note">Comparação de R$ 1.000 no início com o valor hipotético ao fim de 10 anos. O exemplo em real fica constante; o exemplo em dólar considera uma cota em dólar e a conversão cambial. Não inclui aportes, custos, impostos ou inflação; não prevê o futuro.</p>
    ${lina('Diversificar pode reduzir a concentração em uma moeda ou ativo, mas não elimina perdas e não melhora o resultado em todo cenário. Ativos podem cair juntos.')}
    <div class="actions"><div class="actions-right"><button id="simulation-next" class="button button-primary" type="button">Verificar o que aprendi</button></div></div>`,focus);
  screen.querySelectorAll('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{state.scenario=Number(b.dataset.scenario);renderSimulation(false);screen.querySelector(`[data-scenario="${state.scenario}"]`)?.focus({preventScroll:true});}));
  screen.querySelector('#simulation-next').addEventListener('click',()=>{state.phase='post';state.index=0;renderAssessment('post');});
}
function escapeText(value){return String(value).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function resultText(n){return n ? 'Acertou' : 'Revisar';}
function renderResults() {
  const preScore = before.filter((q,i)=>state.pre[i]===q.correct).length;
  const postScore = after.filter((q,i)=>state.post[i]===q.correct).length;
  const topicRows = concepts.map((c,i)=>{const a=state.pre[i]===before[i].correct,b=state.post[i]===after[i].correct;return `<div class="topic-result"><strong>${c.name}</strong><span class="result-tag ${a?'':'missed'}">Antes: ${resultText(a)}</span><span class="result-tag ${b?'':'missed'}">Depois: ${resultText(b)}</span></div>`;}).join('');
  show(`<span class="pill">JORNADA CONCLUÍDA</span><h2>Você deu seu primeiro passo.</h2><p class="screen-lead">Compare suas respostas. A pontuação é um sinal de aprendizado; explicar com suas palavras ajuda a verificar o que realmente ficou.</p>
    <div class="score-grid"><div class="score-card"><span>ANTES DA JORNADA</span><strong>${preScore}/5</strong></div><div class="score-card"><span>DEPOIS DA JORNADA</span><strong>${postScore}/5</strong></div></div>
    <h3 class="question-title">Por conceito</h3>${topicRows}
    <div class="quiz-box"><label for="teachback" class="question-title" style="display:block;font-weight:700">Como você explicaria uma cota tokenizada para alguém? Cite um risco.</label><p class="source-note">Opcional. Use suas palavras e não inclua nomes ou dados financeiros. O texto não recebe nota automática.</p><textarea id="teachback" class="teachback" placeholder="Uma cota tokenizada representa...">${escapeText(state.teachback)}</textarea></div>
    ${lina('Uma cota tokenizada representa uma participação conforme documentos e regras. O token registra uma representação; não garante patrimônio, liquidez ou ausência de perdas.')}
    <h3 class="question-title">Perguntas para levar com você</h3><ul class="checklist"><li>O que a cota representa e quais direitos estão nos documentos?</li><li>Quem emite, administra e guarda os ativos e as chaves?</li><li>Quais são os riscos, custos e condições para resgatar?</li><li>Como conferir a existência do patrimônio e a atuação dos responsáveis?</li></ul>
    <div class="actions"><span class="quiet">O registro é baixado apenas se você escolher.</span><div class="actions-right"><button id="download" class="button button-secondary" type="button">Baixar meu resumo</button><button id="restart-bottom" class="button button-primary" type="button">Fazer novamente</button></div></div>
    <details class="sources"><summary>Fontes e créditos</summary><ul><li><a href="https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno" target="_blank" rel="noopener noreferrer">CVM: risco e retorno</a></li><li><a href="https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas" target="_blank" rel="noopener noreferrer">CVM: cuidados ao investir</a></li><li><a href="https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios" target="_blank" rel="noopener noreferrer">CVM: criptoativos e mercado de valores mobiliários</a></li><li><a href="https://www.hacklabglina.com/#meu-primeiro-investimento-internacional" target="_blank" rel="noopener noreferrer">HackLab Glina: desafio e personagem Lina</a></li></ul></details>`);
  screen.querySelector('#teachback').addEventListener('input',e=>{state.teachback=e.target.value;});
  screen.querySelector('#download').addEventListener('click',downloadReport);
  screen.querySelector('#restart-bottom').addEventListener('click',restart);
}
function downloadReport() {
  const elapsed = state.finishedAt && state.startedAt ? Math.round((state.finishedAt-state.startedAt)/1000) : 0;
  const preScore=before.filter((q,i)=>state.pre[i]===q.correct).length;
  const postScore=after.filter((q,i)=>state.post[i]===q.correct).length;
  const lines=['PRIMEIRO PASSO GLOBAL — RESUMO DA JORNADA','Experiência educativa com dados fictícios; sem identificação automática.',`Tempo aproximado: ${Math.floor(elapsed/60)} min ${elapsed%60} s`,`Acertos antes: ${preScore}/5`,`Acertos depois: ${postScore}/5`,'','POR CONCEITO'];
  concepts.forEach((c,i)=>lines.push(`${c.name}: antes ${resultText(state.pre[i]===before[i].correct)}; depois ${resultText(state.post[i]===after[i].correct)}; tentativas incorretas na lição: ${state.mistakes[c.id]||0}.`));
  lines.push('','EXPLICAÇÃO ESCRITA PELA PESSOA',state.teachback.trim() || '(Não preenchida.)','','A resposta aberta não é avaliada automaticamente. Este resumo fica no dispositivo ao ser baixado.');
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='meu-primeiro-passo-resumo.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function restart(){
  Object.assign(state,{phase:'welcome',index:0,pre:[],post:[],lessonAnswers:{},mistakes:{},selected:null,feedback:null,profile:[null,null,null],scenario:0,teachback:'',startedAt:null,finishedAt:null});
  journey.hidden=true;welcome.hidden=false;moveToTop();
}
document.querySelector('#start').addEventListener('click',()=>{state.phase='pre';state.index=0;state.startedAt=Date.now();welcome.hidden=true;journey.hidden=false;renderAssessment('pre');});
document.querySelector('#restart').addEventListener('click',restart);
