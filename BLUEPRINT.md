# Blueprint — Mundo em Cartas

> Este é o planejamento do Mundo em Cartas, o primeiro protótipo do time. Hoje ele não é a página principal: o endereço principal abre a Expedição Global (`dist/index.html`), e o Mundo em Cartas fica em `dist/mundo.html`. A lista de páginas está no [README](README.md#arquivos).

## Ideia

Uma aventura de cartas com a Lina, para adultos iniciantes. A pessoa começa com um aquecimento, vira e coleta cinco cartas e enfrenta cenários fictícios. A recompensa é reunir ideias e entender riscos: o jogo não simula ganho real e não indica investimentos.

## Telas e sequência

1. **Abertura:** apresentação, tempo estimado, aviso de cenário fictício e botão “Abrir o jogo”.
2. **Aquecimento:** cinco cartas de perguntas, incluindo “ainda não sei”; o gabarito não é exibido nessa etapa.
3. **Baralho:** cinco cartas visuais; a primeira está disponível e as seguintes são destravadas ao concluir cada missão. As coletadas podem ser revistas.
4. **Descoberta:** a pessoa toca para virar a carta. Surgem uma explicação, analogia, exemplo e limite da analogia.
5. **Missão da carta:** três respostas em formato de carta; um erro mostra outra explicação, e o acerto permite guardar a carta.
6. **Radar:** três perguntas educativas sobre reação a oscilações, prazo e objetivo. O resultado repete as escolhas, sem classificação formal ou recomendação.
7. **Cenários:** escolha de cenário e distribuição fictícia; ao virar a carta, a pessoa vê o resultado comparativo ou a limitação de resgate.
8. **Desafio final:** cinco perguntas equivalentes às do começo.
9. **Coleção e aprendizado:** comparação por conceito, resposta aberta opcional, perguntas para levar consigo, revisão das cartas e resumo para baixar.

## Cartas de conteúdo

| Carta | Imagem | Aprendizado |
|---|---|---|
| Cota | Bolo dividido | Representa uma participação conforme regras e documentos. |
| Tokenização | Ingresso digital | O token representa uma cota, mas não comprova sozinho o patrimônio nem garante direitos. |
| Carteira | Carteira com chave | É preciso entender quem controla as chaves e como recuperar o acesso. |
| Registro | Livro com marca de verificação | A rede pode registrar movimentações, mas não garante a qualidade do investimento. |
| Risco | Nuvem e raio | Preço, câmbio, liquidez, custódia e responsáveis podem afetar o resultado. |

## Regras de produto

- Animações de virada, entrada e destaque são visuais; todas as ações também funcionam com toque e teclado. A preferência por movimento reduzido é respeitada.
- Não há cadastro, conta de investimento, transferência, dinheiro real ou envio das respostas ao servidor.
- O simulador usa números inventados e explica suas hipóteses e limites. Diversificar pode diminuir concentração, mas não elimina perdas nem é sempre melhor.
- Não inventar evidências de aprendizagem ou participantes. Os testes com três pessoas devem ser reais e anônimos; veja [TESTES.md](TESTES.md).
- A imagem oficial da Lina permanece com suas cores e proporções. As ilustrações das cartas são vetores desenhados no próprio código.

## Arquivos do jogo

```text
expedicao-global/
├── dist/
│   ├── mundo.html     abertura do Mundo em Cartas
│   ├── game.css       aparência, animações e layout para celular
│   ├── game.js        estados, cartas, missões e simulação
│   ├── content.js     textos e perguntas educativas
│   └── …              demais arquivos, da Expedição Global e de outras versões (veja o README)
├── BLUEPRINT.md
├── PROMPT_PARA_CLAUDE.md
├── TESTES.md
└── README.md
```
