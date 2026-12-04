# Expedição Global com a Lina

Um jogo de educação financeira criado para o desafio **Meu primeiro investimento internacional**, do HackLab Glina 2026. O público escolhido são adultos que nunca investiram e desejam entender o tema antes de tomar qualquer decisão. A partida pretende caber em até 15 minutos: nos testes com três pessoas, levou de 6 a 13 minutos (média de 8 min 40 s).

## O que o jogo faz

- **Aquecimento e desafio final:** cinco perguntas iniciais sem mostrar o gabarito e cinco perguntas equivalentes no fim. A tela de resultados compara antes e depois por conceito e oferece uma resposta aberta para a pessoa explicar com as próprias palavras.
- **Mapa com cinco ilhas:** Cota, Tokenização, Carteira, Registro e Risco. A Lina caminha pelo mapa animado, e cada ilha só abre depois da anterior.
- **Apresentação de cada ilha:** um conceito, uma comparação do dia a dia e onde essa comparação deixa de valer.
- **Rodada “Mito ou fato”:**
  - São 40 cartas no total (8 por ilha). Cada rodada sorteia 5, com pelo menos 2 mitos e 2 fatos.
  - A pessoa arrasta a carta para a esquerda (mito) ou para a direita (fato), toca nos botões ou usa as setas do teclado.
  - Cada carta tem cronômetro, pontos e combo para respostas certas em sequência.
  - Depois de cada resposta, a Lina explica o porquê. Uma carta errada volta no fim da rodada para revisão.
  - A ilha vale de 1 a 3 estrelas, conforme os acertos de primeira.
- **Laboratório do câmbio:** controles deslizantes de preço da cota e de câmbio, com três missões. Uma delas é “a cota sobe em dólar, mas o saldo em reais cai”. O objetivo é separar preço do ativo, câmbio e registro.
- **Privacidade:** não pede cadastro, nome ou valores financeiros pessoais. As respostas ficam só na memória da aba, e o resumo só é baixado se a pessoa clicar no botão. Não há servidor de coleta nem integração com conta, carteira ou investimento real.
- **Acessibilidade:** botão para desligar o som, uso pelo teclado e menos movimento para quem ativar essa preferência no dispositivo. Funciona no celular, com mapa que pode ser arrastado para os lados.

## Repositório e contribuições

Código-fonte: <https://github.com/mafepg-lab/expedicao-global>

Para propor uma mudança, crie um branch a partir de `main`, faça os commits e abra um pull request. Não há etapa de compilação: o que está em `dist/` é exatamente o que vai ao ar.

## Executar

Abra `dist/index.html` em um navegador moderno, ou sirva a pasta `dist` com qualquer servidor estático. Não há dependências nem etapa de compilação. Com Node.js, execute `node serve.cjs` na pasta do projeto e acesse `http://127.0.0.1:4173`. Com Python, rode `python -m http.server 8000` dentro de `dist`.

As fontes opcionais vêm do Google Fonts, e a imagem da Lina vem do site do HackLab. Se esses serviços estiverem indisponíveis, o jogo continua funcionando, com fontes do sistema e uma letra “L” no lugar da imagem.

### Arquivos

O endereço principal do site (`/`, que serve `dist/index.html`) abre direto a Expedição Global. As outras páginas ficam em endereços próprios, listados abaixo.

| Arquivo | Papel |
|---|---|
| `dist/index.html` | Página principal: o jogo Expedição Global |
| `dist/jogo.js` | Lógica, textos das cartas, perguntas e laboratório |
| `dist/jogo.css` | Visual e animações |
| `dist/jogo-art.js` | Ilustrações vetoriais (SVG) originais das ilhas, desenhadas no código |
| `dist/jogo.html` | Redireciona para a página principal, para que links antigos continuem funcionando |

**Outras versões guardadas na pasta, que não são a versão principal:**
- `dist/mundo.html` (com `game.js`, `game.css` e `content.js`): o jogo de cartas “Mundo em Cartas”, que era a página inicial antes da Expedição Global. Continua acessível em `/mundo.html`; o planejamento dele está em [BLUEPRINT.md](BLUEPRINT.md).
- `dist/jogo-animado.html` (com `expedicao-*.js/css` e `dist/assets/`): uma variante da Expedição com imagens geradas por IA, descrita em [LEIA-EXPEDICAO-ANIMADA.md](LEIA-EXPEDICAO-ANIMADA.md).
- `dist/app.js` e `dist/style.css`: a trilha original em formato de quiz, hoje sem página que os carregue.

O time deve decidir o que manter antes de publicar.

## Cenários e limites

Os valores são inventados e não representam produtos, regras, preços ou taxas da Glina. O laboratório parte de 20 cotas fictícias de US$ 10 com o dólar a R$ 5,00 (R$ 1.000) e calcula o saldo em reais como cotas × preço × câmbio. Não considera aportes, impostos, custos, inflação ou reinvestimento. Não há previsão, sugestão de alocação, garantia de retorno ou análise de adequação.

Pontos, estrelas e combos servem para motivar e não provam aprendizagem. As perguntas de antes e depois são semelhantes, mas não foram validadas psicometricamente. A resposta aberta precisa de avaliação humana. Os textos das cartas devem ser revisados pelo time.

## Evidências e entregas do HackLab

O protocolo e as fichas anônimas estão em [TESTES.md](TESTES.md). O roteiro de vídeo está em [PITCH.md](PITCH.md).

**Testes realizados em 04/12/2026** com três adultos sem experiência com cotas tokenizadas, de fora da equipe (P1, P2 e P3), na versão publicada em <https://expedicao-global.adv242adv.workers.dev/>:

| Pessoa | Acertos antes | Acertos depois | Tempo |
|---|---|---|---|
| P1 | 0/5 | 5/5 | 7 min 15 s |
| P2 | 2/5 | 5/5 | 5 min 57 s |
| P3 | 2/5 | 5/5 | 12 min 48 s |

- Média de acertos: 1,33/5 antes e 5/5 depois. As três pessoas melhoraram e terminaram em menos de 15 minutos.
- Por conceito, os maiores saltos foram em tokenização e registro (0/3 antes, 3/3 depois).
- Nenhuma pessoa relatou dificuldade ou sugestão, e a equipe não fez mudanças no jogo depois dos testes.
- A explicação aberta não foi registrada por nenhuma das três pessoas.

Limites: a amostra é pequena e de conveniência, sem grupo de comparação, e as perguntas de antes e depois não são idênticas. A diferença descreve estes três registros e não comprova eficácia geral. O tempo exibido pelo jogo é aproximado.

Para concluir a inscrição, é preciso:
- disponibilizar um link que o público consiga abrir no celular (usado nos testes: <https://expedicao-global.adv242adv.workers.dev/>);
- publicar os arquivos e o README em um GitHub público (feito: veja o link do repositório acima);
- realizar e documentar os testes com pelo menos três pessoas do público escolhido (feito: veja acima);
- gravar um vídeo de até três minutos.

Verifique o edital completo para conhecer as demais condições e a forma de envio. O site do evento informa prazo final de 4 de dezembro de 2026, às 23h59, horário de Brasília. Pessoas menores de idade devem consultar a autorização de responsável indicada no edital.

## Fontes e créditos

- [Enunciado e recursos do desafio 1](https://www.hacklabglina.com/#meu-primeiro-investimento-internacional), incluindo o guia de apoio revisado em 28/10/2026; consultado em 01/12/2026.
- [CVM — Risco e a relação risco x retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno); consultado em 01/12/2026.
- [CVM — Evitando problemas](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas); consultado em 01/12/2026.
- [CVM — Parecer sobre criptoativos e valores mobiliários](https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios); consultado em 01/12/2026.
- [W3C WAI — Page structure](https://www.w3.org/WAI/tutorials/page-structure/); referência sugerida no guia, para estrutura acessível.
- Personagem Lina e imagem: Glina, disponibilizadas para uso em projetos do HackLab conforme as orientações da [página da Lina](https://www.hacklabglina.com/#lina). A imagem é carregada da fonte original e não está incluída neste repositório. As cores e proporções da personagem foram mantidas.
- Ilustrações das ilhas, do mapa e das cartas: vetores originais desenhados no código (`dist/jogo-art.js`), sem imagens de terceiros.
- Fontes DM Sans e DM Serif Display, do Google Fonts, sujeitas às respectivas licenças. Fontes do sistema são usadas como alternativa.

## Uso de IA

- **Claude (Anthropic), via Claude Code:** programou a Expedição Global (página principal) — mecânicas, animações, ilustrações vetoriais, textos das cartas e do laboratório — e atualizou esta documentação.
- **Codex (OpenAI):** pesquisou o enunciado público e criou a trilha original, o “Mundo em Cartas”, a variante `jogo-animado.html` e as imagens dela (ImageGen).

O time participante deve revisar fatos, exemplos, fontes, código e direitos de uso, compreender a solução e registrar quaisquer outras ferramentas ou contribuições antes da entrega.

## Licença

O código e os textos originais do projeto estão sob a licença [MIT](LICENSE). Ela não se aplica a materiais de terceiros, que mantêm seus próprios termos de uso e licenças: a personagem Lina e sua imagem (Glina), as fontes do Google Fonts e as imagens geradas por IA em `dist/assets/`, cujos direitos de uso dependem dos termos da ferramenta que as gerou.
