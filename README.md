# Primeiro Passo Global

Uma trilha de educação financeira criada para o desafio **Meu primeiro investimento internacional**, do HackLab Glina 2026. O público escolhido são adultos que nunca investiram e desejam entender o tema antes de tomar qualquer decisão. A jornada pretende caber em até 15 minutos; o tempo precisa ser confirmado com pessoas reais.

## O que a experiência faz

- Aplica cinco perguntas iniciais sem mostrar o gabarito e cinco perguntas equivalentes ao final. Exibe a comparação por conceito e oferece uma resposta aberta para a pessoa explicar com suas próprias palavras.
- Explica cota, tokenização, carteira, registro e risco. Cada conceito tem uma analogia, um exemplo fictício, um limite da analogia e uma pergunta com feedback; após um erro, a Lina mostra outra explicação.
- Inclui uma reflexão educativa sobre tolerância a oscilações, prazo e objetivo. O resultado **não é** uma avaliação formal de perfil nem uma recomendação.
- Compara três distribuições em dois cenários fictícios ao longo de 10 anos, além de uma situação de resgate antecipado. Explicita que diversificar pode reduzir a concentração, mas não elimina perdas nem necessariamente melhora o resultado.
- Não solicita cadastro, nome ou valores financeiros pessoais. As respostas permanecem na memória da aba; o resumo só é baixado no dispositivo se a pessoa clicar no botão. Não existe servidor de coleta nem integração com conta, carteira ou investimento real.

## Executar

Abra `dist/index.html` em um navegador moderno, ou sirva a pasta `dist` com um servidor estático de sua preferência. Por exemplo, caso Python esteja instalado:

```sh
cd dist
python -m http.server 8000
```

Depois acesse `http://localhost:8000`. Não há dependências de instalação nem etapa de compilação. A fonte opcional é carregada do Google Fonts e a imagem da Lina é carregada do site do HackLab; se estiverem indisponíveis, a jornada continua com fontes locais e sem a imagem. O funcionamento e os dados da jornada não dependem desses serviços.

Se preferir usar Node.js, execute `node serve.cjs` na pasta do projeto e acesse `http://127.0.0.1:4173`.

## Cenários e limites

Os valores são inventados e não representam produtos, regras, preços ou taxas da Glina. Os cálculos assumem R$ 1.000 iniciais, investimento hipotético em real sem variação e um investimento hipotético em dólar cujo preço e câmbio mudam conforme o cenário. A distribuição meio a meio é a média das duas pernas, sem rebalanceamento, aportes, impostos, custos, inflação ou reinvestimento. Não há previsão, sugestão de alocação, garantia de retorno ou análise de adequação.

A pontuação por si só não prova aprendizagem. As perguntas antes/depois são semelhantes, mas não foram validadas psicometricamente. A resposta aberta precisa de avaliação humana. A duração também é uma hipótese até o teste com participantes.

## Evidências e entregas do HackLab

O protocolo e as fichas anônimas estão em [TESTES.md](TESTES.md). **Os testes com três pessoas ainda não foram realizados ou registrados neste repositório.** Não invente participantes, resultados ou alterações. O roteiro de vídeo está em [PITCH.md](PITCH.md).

Para concluir a inscrição, é necessário disponibilizar um link que o público consiga abrir no celular, publicar os arquivos e o README em um GitHub público, realizar e documentar os testes com pelo menos três pessoas do público escolhido e gravar um vídeo de até três minutos. Verifique o edital completo para conhecer as demais condições e a forma de envio. O site do evento informa prazo final de 4 de dezembro de 2026, às 23h59, horário de Brasília. Pessoas menores de idade devem consultar a autorização de responsável indicada no edital.

## Fontes e créditos

- [Enunciado e recursos do desafio 1](https://www.hacklabglina.com/#meu-primeiro-investimento-internacional), incluindo o guia de apoio revisado em 28/10/2026; consultado em 01/12/2026.
- [CVM — Risco e a relação risco x retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno); consultado em 01/12/2026.
- [CVM — Evitando problemas](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas); consultado em 01/12/2026.
- [CVM — Parecer sobre criptoativos e valores mobiliários](https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios); consultado em 01/12/2026.
- [W3C WAI — Page structure](https://www.w3.org/WAI/tutorials/page-structure/); referência sugerida no guia, para estrutura acessível.
- Personagem Lina e imagem: Glina, disponibilizadas para uso em projetos do HackLab conforme as orientações da [página da Lina](https://www.hacklabglina.com/#lina). A imagem é carregada da fonte original e não está incluída neste repositório. As cores e proporções da personagem foram mantidas.
- Fontes DM Sans e DM Serif Display fornecidas pelo Google Fonts; estão sujeitas às respectivas licenças disponíveis nos repositórios das fontes. Fontes do sistema são usadas como alternativa.

## Uso de IA

O Codex (OpenAI) foi usado para pesquisar o enunciado público, elaborar conteúdo, programar a experiência e preparar documentação. O time participante deve revisar fatos, exemplos, fontes, código e direitos de uso, compreender a solução e registrar quaisquer outras ferramentas ou contribuições utilizadas antes da entrega.

A licença dos arquivos originais do projeto ainda deve ser escolhida pelo time antes da publicação no GitHub. Os materiais de terceiros mantêm seus próprios termos de uso e licenças.
