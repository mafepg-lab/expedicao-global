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

