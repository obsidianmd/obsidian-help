---
permalink: plugins/search
publish: true
mobile: true
description: Pesquisa é um plugin nativo que ajuda você a encontrar dados no seu cofre do Obsidian usando termos de pesquisa e operadores para refinar resultados.
aliases:
  - Plugins/Busca
---
Localizar é um [[Plugins nativos|plugin nativo]] que ajuda você a encontrar dados no seu cofre do Obsidian usando termos de pesquisa e operadores para refinar resultados.

Por padrão, você pode encontrar o plugin Localizar na barra lateral esquerda ![[lucide-search.svg#icon]]. Você também pode abrir o Localizar pressionando `Ctrl+Shift+F` (Windows/Linux) ou `Command+Shift+F` (macOS).

Para pesquisar apenas na nota ativa, use [[Pesquisar e Substituir|Localizar e substituir]].

- **Pesquisar texto selecionado**: Se você selecionar texto no editor e abrir o Localizar com o atalho de teclado, o Localizar mostrará os resultados para o texto selecionado.
- **Pesquisar termos recentes**: Abra o Localizar com um termo vazio para listar os termos de pesquisa recentes. Clique em qualquer um deles para usar o termo de pesquisa novamente.

> [!info] Arquivos ignorados
> Arquivos que correspondem aos seus padrões de [[Configurações#Arquivos ignorados|Arquivos ignorados]] não aparecerão nos resultados do Localizar.

## Termos de pesquisa

Um termo de pesquisa é a palavra ou frase que você digita no campo de pesquisa. Aprender a escrever termos de pesquisa de forma eficaz pode ajudá-lo a encontrar rapidamente o que procura, mesmo em cofres grandes. O Obsidian pesquisa apenas o conteúdo de notas e arquivos Canvas.

> [!tip]- Pesquisando caminhos e nomes de arquivo
> Por padrão, você só pode pesquisar os caminhos e nomes de arquivo de notas e arquivos Canvas. Para pesquisar um caminho ou nome de arquivo de qualquer arquivo no cofre, use o operador `path` ou `file`.

Cada palavra no termo de pesquisa é correspondida independentemente em cada arquivo. Para pesquisar uma frase exata, envolva-a com aspas, por exemplo `"star wars"`. Para pesquisar texto entre aspas dentro de uma frase exata, você pode _escapar_ as aspas adicionando uma barra invertida (`\`) antes da aspa, por exemplo `"they said \"hello\" to each other"`.

Você pode controlar se deseja retornar arquivos que contenham _todas_ as palavras do seu termo de pesquisa, ou _qualquer_ uma das palavras:

- `meeting work` retorna arquivos que contêm tanto `meeting` quanto `work`.
- `meeting OR work` retorna arquivos que contêm `meeting` ou `work`.

Você pode até combinar os dois no mesmo termo de pesquisa.

- `meeting work OR meetup personal` retorna arquivos de reuniões de trabalho e encontros pessoais.

Você pode usar parênteses para controlar a prioridade de cada expressão.

- `meeting (work OR meetup) personal` retorna arquivos que contêm `meeting`, `personal` e pelo menos um dos termos `work` e `meetup`.

Para excluir, ou negar, uma palavra dos resultados da pesquisa, adicione um hífen (`-`) antes dela:

- `meeting -work` retorna arquivos que contêm `meeting` mas não `work`.

Você pode excluir múltiplas expressões:

- `meeting -work -meetup` retorna arquivos que contêm `meeting` mas não `work` ou `meetup`.

Você pode excluir uma combinação de expressões usando parênteses:

- `meeting -(work meetup)` retorna arquivos que contêm `meeting` mas não _ambos_ `work` e `meetup`.

Para filtrar resultados usando os operadores menor que (`<`) e maior que (`>`), envolva-os com colchetes (`[]`) ou aspas (`""`):

- `meeting [duration:<5]` retorna arquivos que contêm “meeting” e em que a duração é menor que 5.
- `meeting [duration:>5]` retorna arquivos que contêm “meeting” e em que a duração é maior que 5.

> [!tip]- Explicar termos de pesquisa
> Para solucionar problemas em uma pesquisa complexa, selecione **Mais opções** ![[lucide-more-horizontal.svg#icon]] ao lado do campo de pesquisa e, em seguida, selecione **Explicar termos de pesquisa**. Em dispositivos móveis, o menu fica ao lado do seletor de visualizações da barra lateral.

## Operadores de pesquisa

Operadores de pesquisa permitem termos de pesquisa mais refinados para filtrar seus resultados ainda mais.

Alguns operadores até permitem adicionar um termo de pesquisa aninhado dentro de parênteses, por exemplo: `task:(call OR email)`.

| Operador de pesquisa | Descrição                                                                                                                                                                                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `file:`              | Encontra texto no nome do arquivo. Corresponde a qualquer arquivo no cofre.<p/>Exemplo: `file:.jpg` ou `file:202209`.                                                                                                                                                                                           |
| `path:`              | Encontra texto no caminho do arquivo. Corresponde a qualquer arquivo no cofre.<p/>Exemplo: `path:"Daily notes/2022-07"`.                                                                                                                                                                                        |
| `content:`           | Encontra texto no conteúdo do arquivo.<p/>Exemplo: `content:"happy cat"`.                                                                                                                                                                                                                                        |
| `match-case:`        | Correspondência sensível a maiúsculas/minúsculas.<p/>Exemplo: `match-case:HappyCat`.                                                                                                                                                                                                                            |
| `ignore-case:`       | Correspondência insensível a maiúsculas/minúsculas.<p/>Exemplo: `ignore-case:ikea`.                                                                                                                                                                                                                             |
| `tag:`               | Encontra tag no arquivo.<p/>Exemplo: `tag:#work`.<p/>Tenha em mente que pesquisar por `tag:#work` não retornará resultados para `#myjob/work`.<br /><br />**Nota**: Como `tag:` ignora correspondências em blocos de código e em conteúdo não-Markdown, geralmente é mais rápido e preciso do que uma pesquisa normal de texto completo por `#work`. |
| `line:`              | Encontra arquivos que contêm pelo menos uma linha correspondente a `x`.<p/>Exemplo: `line:(mix flour)`.<p/><br>**Nota:** Usar `-line` nega a pesquisa, significando que encontrará arquivos onde nenhuma linha corresponde a `x`.                                                                                |
| `block:`             | Encontra correspondências no mesmo bloco.<p/>Exemplo: `block:(dog cat)`.<p/>**Nota**: Como `block:` requer que o Localizar analise o conteúdo Markdown em cada arquivo, a pesquisa pode demorar mais para ser concluída. |
| `section:`           | Encontra correspondências na mesma seção (texto entre dois cabeçalhos).<p/>Exemplo: `section:(dog cat)`.                                                                                                                                                                                                        |
| `task:`              | Encontra correspondências em uma [[Sintaxe de formatação básica#Listas de tarefas\|tarefa]] bloco a bloco.<p/>Exemplo: `task:call`.                                                                                                                                                                             |
| `task-todo:`         | Encontra correspondências em uma [[Sintaxe de formatação básica#Listas de tarefas\|tarefa]] *não concluída* bloco a bloco.<p/>Exemplo: `task-todo:call`.                                                                                                                                                        |
| `task-done:`         | Encontra correspondências em uma [[Sintaxe de formatação básica#Listas de tarefas\|tarefa]] *concluída* bloco a bloco.<p/>Exemplo: `task-done:call`.                                                                                                                                                            |

## Pesquisar propriedades

Você pode usar dados armazenados em [[Propriedades]] nos seus termos de pesquisa.

Use colchetes ao redor do nome de uma propriedade `[propriedade]` para retornar arquivos com essa propriedade:

- `[aliases]` retorna arquivos que contêm a propriedade `aliases`

Use colchetes e dois pontos `[propriedade:valor]` para retornar arquivos com essa propriedade e valor:

- `[aliases:Name]` retorna arquivos onde o valor da propriedade `aliases` é `Name`

Use `null` como valor para encontrar propriedades que não têm valor:

- `[aliases:null]` retorna arquivos onde a propriedade `aliases` existe mas não tem valor

> [!info]+ Valores vazios
> O operador `null` funciona quando uma propriedade está vazia (ex., `aliases: `), mas não quando a propriedade contém aspas vazias (`""`) ou colchetes vazios (`[]`).

Tanto propriedade quanto valor permitem subconsultas, como parênteses para agrupamento, o operador `OR`, aspas duplas para correspondência exata e regex.

- `[status:Draft OR Published]` retorna arquivos onde o valor da propriedade `status` é `Draft` ou `Published`

## Alterar sensibilidade a maiúsculas/minúsculas

Por padrão, os termos de pesquisa não diferenciam maiúsculas de minúsculas. Se você quiser pesquisar com a capitalização exata do seu termo de pesquisa, selecione **Diferenciar maiúsculas de minúsculas** ![[obsidian-icon-upper-lowercase.svg#icon]] dentro do campo de pesquisa. Você também encontra essa opção em **Mais opções** ![[lucide-more-horizontal.svg#icon]].

Esta configuração pode ser alternada. Se o ícone de **Diferenciar maiúsculas de minúsculas** estiver destacado, significa que você está fazendo uma pesquisa sensível a maiúsculas/minúsculas.

## Alterar ordem de classificação dos resultados

1. Digite um [[#Termos de pesquisa|termo de pesquisa]].
2. Abaixo do campo de pesquisa, selecione o menu suspenso à direita.
3. Selecione a ordem de classificação desejada. O padrão é "Relevância".

As seguintes opções estão disponíveis:

- Relevância
- Nome do arquivo (A a Z)
- Nome do arquivo (Z a A)
- Data de modificação (mais recentes primeiro)
- Data de modificação (mais antigas primeiro)
- Data de criação (mais recentes primeiro)
- Data de criação (mais antigas primeiro)

## Copiar resultados da pesquisa

1. Digite um [[#Termos de pesquisa|termo de pesquisa]].
2. Abaixo do campo de pesquisa, selecione o ícone de três pontos ao lado do número de resultados.
3. Selecione **Copiar resultados da pesquisa**.

## Usar expressões regulares

Uma expressão regular é um conjunto de caracteres que descreve um padrão de texto. Para usar expressões regulares no seu termo de pesquisa, envolva a expressão com barras (`/`).

- `/\d{4}-\d{2}-\d{2}/` corresponde a uma data ISO 8601, como 2022-01-01.

Você pode até combinar expressões regulares com operadores de pesquisa:

- `path:/\d{4}-\d{2}-\d{2}/` retorna arquivos com uma data no caminho do arquivo.

Para mais informações sobre como escrever expressões regulares, consulte o [guia prático de Regex](https://www.freecodecamp.org/news/practical-regex-guide-with-real-life-examples/) do FreeCodeCamp ou a documentação de [Expressões regulares](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions) da Mozilla.

> [!info]+ Expressões regulares no estilo JavaScript
> Expressões regulares vêm em diferentes variantes que podem parecer diferentes umas das outras. O Obsidian usa expressões regulares no estilo JavaScript.

## Configurar as configurações de pesquisa

Para configurar o Localizar, selecione **Mais opções** ![[lucide-more-horizontal.svg#icon]] ao lado do campo de pesquisa. Em dispositivos móveis, o menu fica ao lado do seletor de visualizações da barra lateral.

| Configuração                            | Descrição                                                                                     |
|-----------------------------------------|-----------------------------------------------------------------------------------------------|
| **Diferenciar maiúsculas de minúsculas** | Encontra apenas texto com a mesma capitalização.                                               |
| **Recolher resultados**                 | Oculta o texto correspondente abaixo do nome de cada arquivo.                                 |
| **Mostrar mais contexto**               | Mostra mais texto ao redor de cada correspondência.                                          |
| **Explicar termos de pesquisa**         | Explica seu termo de pesquisa em texto sem formatação.                                        |
| **Ordenar**                             | Altera a [[#Alterar ordem de classificação dos resultados\|ordem dos resultados]].            |

## Incorporar resultados de pesquisa em uma nota

Para incorporar resultados de pesquisa em uma nota, adicione um bloco de código `query`:

````
```query
embed OR search
```
````

O [[Introdução ao Obsidian Publish|Obsidian Publish]] não suporta [[Limitações do Publish#Pesquisa|resultados de pesquisa]] incorporados. Para ver um exemplo renderizado ao vivo, use o bloco de código acima dentro do seu cofre.

![[search-query-rendered.png]]
