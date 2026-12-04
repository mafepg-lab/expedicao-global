# Se quiser continuar o projeto no Claude

O jogo já está criado. Não é necessário criar pastas para usá-lo: os arquivos ficam em `C:\Users\maria\Documents\Glina\mundo-em-cartas-codex`. Caso queira trabalhar em outra ferramenta, compartilhe uma cópia dos arquivos do jogo: `dist/index.html`, `dist/game.css`, `dist/game.js`, `dist/content.js`, `BLUEPRINT.md` e `README.md`. Mantenha os quatro primeiros juntos na mesma pasta `dist`, pois o HTML procura os outros arquivos ali.

Se a ferramenta pedir uma pasta nova, crie uma pasta chamada `mundo-em-cartas`, crie dentro dela uma subpasta `dist` e coloque os quatro arquivos do jogo nessa subpasta. Os documentos podem ficar na pasta principal. Não é preciso copiar `.git` nem `.openai`.

## Prompt para copiar

```text
Estou participando do HackLab Glina, no desafio “Meu primeiro investimento internacional”. Já tenho um protótipo chamado Mundo em Cartas. Vou fornecer os arquivos index.html, game.css, game.js, content.js, o README e o blueprint.

Leia os arquivos antes de alterar qualquer coisa. Quero que você melhore a experiência visual e a dinâmica do jogo sem apagar as funcionalidades existentes. Priorize as seguintes melhorias: [escreva aqui a melhoria desejada, por exemplo: uma animação de celebração quando uma carta é coletada].

Respeite os requisitos do desafio: experiência curta e acessível no celular; cinco conceitos (cota, tokenização, carteira, registro e risco), cada um com analogia, exemplo e limite; diagnóstico antes e depois; explicação com palavras próprias; cenários e dados fictícios; riscos de câmbio, liquidez e custódia; nenhuma promessa de retorno ou recomendação de investimento. Diversificação pode reduzir concentração, mas não elimina perdas. Preserve as cores e proporções da Lina oficial.

Mantenha o funcionamento por toque e teclado e respeite a preferência por movimento reduzido. Não peça cadastro nem colete dados pessoais. Não invente resultados de testes com usuários. Mantenha o projeto simples, com HTML, CSS e JavaScript, e preserve a estrutura de arquivos existente.

Explique quais arquivos mudou, como executar e quais testes realmente fez. Não publique nem altere permissões de acesso sem eu pedir.
```

Exemplo de pedido complementar: “Na missão da carta de risco, crie uma animação breve de nuvem e sol, mas mantenha uma alternativa sem movimento e o mesmo conteúdo educativo.”
