# Roteiro de teste com pessoas

**Status: realizado em 4/12/2026 com 3 pessoas fora do time (P1 a P3).** Os resultados estão nas fichas abaixo e vêm do relatório da equipe, montado a partir dos resumos baixados no próprio jogo. A seção “Verificação técnica” registra, à parte, a conferência automatizada das páginas feita no mesmo dia; ela não substitui o teste com pessoas.

## Resumo dos testes com pessoas

- Pessoas: 3, todas de fora da equipe e pertencentes ao público escolhido (adultos sem experiência com cotas tokenizadas), conforme confirmação da equipe.
- Acertos antes: média 1,33 de 5 (26,7%). Acertos depois: média 5,00 de 5 (100%). Diferença média: +3,67 acertos.
- Melhoraram: 3 de 3. Mantiveram: 0. Diminuíram: 0.
- Tempo médio: 8 min 40 s. As 3 pessoas terminaram em menos de 15 minutos.
- Por conceito (soma das 3 pessoas): Cota 2/3 → 3/3; Tokenização 0/3 → 3/3; Carteira 1/3 → 3/3; Registro 0/3 → 3/3; Risco 1/3 → 3/3.
- Limitações: amostra pequena, de conveniência e sem grupo de comparação; as perguntas do início e do fim tratam dos mesmos conceitos, mas não são idênticas. A diferença descreve estes registros e não comprova eficácia geral. Nenhuma das 3 pessoas registrou a explicação aberta, então essa parte não pôde ser avaliada.

## Roteiro usado

O desafio pede pelo menos três pessoas do público escolhido fora do time. Convide adultos iniciantes, sem pedir nome, documentos, renda, saldos ou informações financeiras. Explique que a participação é voluntária, que a pessoa pode parar a qualquer momento e que serão anotados apenas resultados anônimos.

## Preparação

1. Abra a experiência em um celular, preferencialmente com uma conexão que a pessoa teria normalmente. Anote o aparelho/navegador em termos gerais, sem identificar a pessoa.
2. Peça que a pessoa jogue por conta própria. Observe se ela entende que deve arrastar cada carta para “mito” ou “fato” (ou usar os botões), se o cronômetro gera pressão demais e se ela lê as explicações da Lina. Cronometre desde o início até o fim e observe onde hesita, sem ensinar as respostas. Não grave áudio ou imagem sem consentimento específico.
3. Na tela final, anote os acertos antes/depois e por conceito, se a pessoa concordar. A própria pessoa pode escolher baixar o resumo. Não copie informações pessoais que ela possa ter digitado na resposta aberta.
4. Pergunte: “Como você explicaria uma cota tokenizada a outra pessoa?” e “O que esse token não garante? Dê um exemplo de risco e uma pergunta que faria antes de investir.” Registre uma síntese anônima, não uma frase atribuível à pessoa.
5. Pergunte o que confundiu, o que ajudou e se alguma tela foi difícil de usar. Teste também aumento de texto e uso sem áudio. Confirme se o percurso cabe em 15 minutos.
6. Faça correções com base em observações reais e registre o que mudou. Se necessário, teste novamente a mudança com pessoas reais e indique quando isso aconteceu.

## Fichas — preencher depois de cada teste

| Campo | P01 | P02 | P03 |
|---|---|---|---|
| Data | 04/12/2026 | 04/12/2026 | 04/12/2026 |
| Pessoa fora do time e público escolhido confirmado | Sim, confirmado pela equipe | Sim, confirmado pela equipe | Sim, confirmado pela equipe |
| Aparelho e navegador, sem identificação | Não registrado | Não registrado | Não registrado |
| Tempo do início ao fim | 7 min 15 s | 5 min 57 s | 12 min 48 s |
| Acertos antes / depois | 0/5 → 5/5 (+5) | 2/5 → 5/5 (+3) | 2/5 → 5/5 (+3) |
| Conceitos que exigiram revisão | Não detalhado por pessoa (ver resumo por conceito acima) | Não detalhado por pessoa | Não detalhado por pessoa |
| Síntese anônima da explicação em palavras próprias | Não registrada | Não registrada | Não registrada |
| Dúvida ou dificuldade observada | Nenhuma relatada | Nenhuma relatada | Nenhuma relatada |
| O que funcionou | Percurso completo, com 5/5 no desafio final | Percurso completo, com 5/5 no desafio final | Percurso completo, com 5/5 no desafio final |
| Mudança feita a partir da observação | Nenhuma necessária | Nenhuma necessária | Nenhuma necessária |

Fonte: resumos baixados no jogo (`expedicao-global-resumo (1).txt`, `expedicao-global-resumob.txt`, `expedicao-global-resumoc.1.2.1.txt`), consolidados no relatório da equipe. O tempo do resumo é aproximado.

## Registro das alterações

| Observação real | Tela antes | Mudança realizada | Verificação posterior |
|---|---|---|---|
| Nenhuma dificuldade relatada pelas 3 pessoas | — | Nenhuma mudança feita por causa dos testes com pessoas | — |

As correções da seção “Verificação técnica” vieram da conferência automatizada, não da observação das pessoas.

## Verificação técnica (04/12/2026)

Conferência automatizada com Playwright e Chromium, servindo `dist/` com `node serve.cjs`. Um roteiro jogou cada página do início ao fim, conferiu o resultado e registrou erros no console. A única falha de rede vista foi a imagem da Lina, hospedada em hacklabglina.com, que o ambiente de teste não acessa; nesse caso o jogo mostra a letra “L” no lugar, como previsto.

| Cenário do roteiro | Página | Resultado |
|---|---|---|
| Celular (Pixel 7): percurso completo, das 5 perguntas iniciais ao resultado | Expedição Global (`index.html`) | Passou, sem erros no console |
| Computador (1280×800): percurso completo | Expedição Global | Passou, sem erros no console |
| Arrastar a carta para “mito”/“fato” e usar os botões | Expedição Global | Passou nos dois modos |
| Errar uma carta: explicação da Lina e carta de volta para revisão | Expedição Global | Passou (a ilha termina com 2 estrelas) |
| Laboratório do câmbio: as 3 missões liberam “Concluir a ilha” | Expedição Global | Passou |
| Tela final: antes/depois, por ilha e resposta aberta | Expedição Global | Passou (0/5 → 5/5 no teste) |
| Baixar o resumo e conferir o arquivo | Expedição Global e Mundo em Cartas | Passou; o texto digitado sai como texto puro |
| “Jogar de novo” volta ao início com placar zerado | Expedição Global e Mundo em Cartas | Passou |
| Uso sem áudio (botão 🔊 desligado) | Expedição Global | Passou; nenhum som é criado |
| Texto ampliado a 200% no celular | Expedição Global | Passou após 2 correções (abaixo); sem rolagem lateral |
| Cartas, missões, radar, 3 cenários e desafio final | Mundo em Cartas (`mundo.html`) | Passou, sem erros no console |
| “Rever meu baralho” e voltar ao resultado | Mundo em Cartas | Passou após 1 correção (abaixo) |
| Endereço antigo `jogo.html` | Redirecionamento | Passou; abre a Expedição Global |
| Percurso cabe em 15 minutos | Expedição Global | Sim: cerca de 1 min no roteiro automático e 8 min 40 s em média com pessoas |

Correções feitas nesta revisão:

1. **Texto ampliado, explicação da Lina** (`dist/jogo.css`): com o texto a 200%, a caixa de explicação passava do topo da tela e o título ficava inacessível. Agora ela tem altura máxima e rolagem própria.
2. **Texto ampliado, carta cobrindo os botões** (`dist/jogo.css`): o baralho tinha altura fixa e a carta, ao crescer, ficava por cima dos botões “Mito” e “Fato”. Agora o baralho cresce com a carta e os botões ficam logo abaixo. No tamanho normal, a tela não mudou.
3. **Rever uma carta no Mundo em Cartas** (`dist/game.js`): ao rever uma carta já coletada, o botão “Voltar ao baralho” só aparecia depois de virar a carta, e não havia outro caminho de volta. Agora a carta abre já virada.
4. **Servidor local** (`serve.cjs`): passou a enviar as imagens `.png` com o tipo correto.

Ponto de atenção, sem mudança: com o texto a 200%, os botões “Mito” e “Fato” ficam abaixo da carta e é preciso rolar a tela, dentro dos 15 segundos de cada carta. Arrastar a carta e as setas do teclado continuam funcionando sem rolar.

Ao compartilhar evidências, confira se capturas e resumos não mostram nomes, respostas pessoais, dados financeiros ou outras informações que identifiquem os participantes.
