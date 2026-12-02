# Biblioteca Horizonte

Catálogo digital de livros feito para o Trabalho 02 com React 18, Vite, Tailwind CSS v4 e componentes shadcn/ui locais (`Button`, `Input` e `Card`). Os dados e empréstimos existem apenas enquanto a página está aberta.

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção, execute `npm run build`.

## Decisões técnicas

- O catálogo fica em `src/data/books.js`, separado dos componentes. A lista tem dez livros, cinco gêneros e disponibilidade inicial.
- O filtro fica no `App` e é enviado por props para `FilterBar` e `BookGrid` (lifting state up). A lista visível é calculada com `filter`.
- `loans` é o único estado de empréstimos. O contador do cabeçalho vem de `loans.length`; empréstimos e devoluções criam arrays novos.
- O formulário mantém o campo no estado, impede o envio padrão e verifica `@` e um ponto depois dele.
- O botão de tema coloca/remove `dark` no elemento que envolve a aplicação. As classes Tailwind `dark:` mudam o fundo e os componentes.
- `checkAvailability` retorna uma Promise resolvida por `setTimeout`, para mostrar carregamento antes do resultado.
- As ações publicam eventos em `src/lib/eventBus.js`. `ActivityPanel` assina no `useEffect`, cancela a assinatura no cleanup e mantém somente cinco registros.

## Event loop (RF7)

Para `console.log('sincrono')`, um `Promise.then` que imprime `microtask` e um `setTimeout` que imprime `macrotask`, a ordem é: `sincrono`, `microtask`, `macrotask`. O código síncrono é executado primeiro na call stack. Quando ela esvazia, o JavaScript processa a fila de microtasks, incluindo `Promise.then`. Depois processa a fila de macrotasks, que inclui `setTimeout`. O tempo `0` do timer apenas agenda o callback; não o executa imediatamente.

## Observer

```mermaid
flowchart LR
  A[Header, catálogo e formulário] -->|emit activity| B[eventBus]
  B -->|notifica assinantes| C[ActivityPanel]
  C -->|cleanup unsubscribe| B
```

## Capturas de tela

As capturas de desktop, celular e tema escuro estão salvas em `docs/`: `biblioteca-desktop.png`, `biblioteca-celular.png` e `biblioteca-dark.png`.
