---
permalink: keyboard
publish: true
mobile: true
description: 'Use e personalize a barra de ferramentas do editor, o teclado de formatação e o Gamepad Markdown no celular.'
---
No [[iOS e iPadOS|iOS]] e [[Android]], o Obsidian adiciona uma barra de ferramentas acima do teclado do sistema, e dois teclados para editar Markdown:

- A [[#Barra de ferramentas do editor|barra de ferramentas do editor]] insere links e anexos, e executa comandos.
- O [[#Teclado de formatação|teclado de formatação]] estiliza texto.
- O [[#Gamepad Markdown]] move o cursor, seleciona texto e edita blocos e tabelas.

## Barra de ferramentas do editor

A barra de ferramentas do editor é a fila de botões acima do teclado. Deslize para a esquerda ou direita na barra de ferramentas para ver mais botões.

![[ios-editor-toolbar.png|386]]

Por predefinição, tem estes botões:

- ![[lucide-paperclip.svg#icon]] **Inserir anexo** adiciona um ficheiro, desenho, digitalização ou foto. Consulte [[Anexos#Adicionar um anexo no móvel|Adicionar um anexo no móvel]].
- ![[lucide-command.svg#icon]] **Comandos** abre uma lista pesquisável de comandos.
- ![[lucide-link.svg#icon]] **Adicionar link** adiciona um [[Ligações internas|link interno]]. Prima e mantenha premido para adicionar uma incorporação ou um link externo.
- ![[lucide-undo-2.svg#icon]] **Anular** e ![[lucide-redo-2.svg#icon]] **Refazer** avançam e recuam nas suas edições.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Teclado de formatação** abre o [[#Teclado de formatação|teclado de formatação]].
- ![[lucide-list-plus.svg#icon]] **Teclado de blocos** abre o [[#Gamepad Markdown]].
- **Opções contextuais** dependem de onde está o seu cursor.

### Opções contextuais

A barra de ferramentas adiciona botões quando o cursor está num destes blocos:

- **Lista** — Indentar ou reverter indentação do item, movê-lo para cima ou para baixo, ou mudar o tipo de lista.
- **Tabela** — Adicionar ou eliminar linhas e colunas, ou mover uma linha para cima ou para baixo.
- **Bloco de código** — Escolher o idioma.
- **Bloco de destaque** — Escolher o tipo.

### Personalizar a barra de ferramentas do editor

1. Abra **[[Definições]] → Interface → Barra de ferramentas do editor**.
2. Arraste um botão para o mover, ou remova os que não utiliza.
3. Selecione **Adicionar um comando...** para adicionar um botão para um comando.

Para repor um botão predefinido, selecione-o em **Predefinições**. Para anular todas as suas alterações, selecione **Restaurar predefinição**.

### Personalizar a lista de comandos

O botão **Comandos** lista os seus comandos escolhidos primeiro, seguidos dos outros que pode executar. Para escolher quais aparecem primeiro:

1. Abra **[[Definições]] → Interface → Comandos do editor**.
2. Em **Comandos**, arraste os comandos para os reordenar, ou remova os que não utiliza.
3. Para adicionar um comando de edição, selecione-o em **Mais comandos**. Para adicionar qualquer outro comando, selecione **Adicionar um comando...**.

## Alternar teclados

O teclado de formatação e o Gamepad Markdown tomam o lugar do teclado do sistema. Enquanto edita uma nota, use os botões na barra de ferramentas do editor:

- Selecione ![[obsidian-icon-upper-lowercase.svg#icon]] para abrir o teclado de formatação.
- Selecione ![[lucide-list-plus.svg#icon]] para abrir o Gamepad Markdown. Nas definições, este botão chama-se **Teclado de blocos**.
- Deslize para a esquerda ou direita nas teclas para alternar entre os dois. No Gamepad, comece o deslizar fora dos pads.
- Selecione o mesmo botão novamente para voltar ao teclado do sistema.

Se não vir estes botões, [[#Personalizar a barra de ferramentas do editor|adicione-os de volta à barra de ferramentas]].

## Teclado de formatação

Selecione texto e depois selecione uma tecla para o formatar. Se nada estiver selecionado, a formatação aplica-se à palavra no cursor, ou ao próximo texto que escrever.

![[ios-formatting-keyboard.png|400]]

- **Cabeçalhos** — Transforma a linha num cabeçalho, ou de volta em texto de corpo.
- **Texto** — Negrito, itálico, rasurado, código e realce. Escolha a cor de realce com a tecla ao lado.
- **Listas** — Lista com marcadores, numerada e lista de tarefas. Indentar ou reverter indentação de um item.
- **Links** — Adicionar um [[Ligações internas|link interno]] ou link externo. O teclado do sistema volta para que possa escrever.
- **Matemática e notas de rodapé** — Adicionar matemática inline ou uma [[Sintaxe de formatação básica#Notas de rodapé|nota de rodapé]].

Selecione uma tecla realçada novamente para remover essa formatação.

## Gamepad Markdown

O Gamepad Markdown está disposto como um controlador de jogo, com um pad de cada lado e teclas no meio.

![[ios-markdown-gamepad.png|400]]

- **Pad direito** — Move o cursor para cima, baixo, esquerda ou direita. Mantenha premida uma direção para continuar a mover.
- **Pad esquerdo** — Move a linha para cima ou para baixo, e indenta ou reverte a indentação.
- **Teclas do meio** — Transforma a linha numa lista ou citação, ou insere um [[Chamamentos|bloco de destaque]], bloco de código, bloco matemático, incorporação ou tabela. Escolha o tipo de bloco de destaque ou o idioma do código com a tecla ao lado.
- **Lixo** — Elimina o parágrafo.
- **Selecionar** — Ativa ou desativa a seleção. Esta tecla está ao lado de **Lixo**.

### Selecionar texto

Quando a seleção está ativa, os pads e as teclas mudam:

![[ios-markdown-gamepad-select.png|400]]

- O pad esquerdo move o início da seleção, e o pad direito move o fim.
- As teclas do meio cortam, copiam e colam.
- **Selecionar bloco** seleciona o bloco no cursor. A tecla muda então para **Selecionar tudo** para a nota inteira, e depois para **Desselecionar tudo**. Numa célula de tabela, seleciona o texto da célula em vez disso.
- **Lixo** elimina o texto selecionado.

A seleção também se desativa quando fecha o teclado.

### Editar tabelas

Quando o cursor está numa [[Sintaxe de formatação avançada#Tabelas|tabela]], as teclas mudam para controlos de tabela:

![[ios-markdown-gamepad-table.png|400]]

- **Pad esquerdo** — Move a linha para cima ou para baixo, ou a coluna para a esquerda ou direita.
- **Teclas do meio** — Adicionar, duplicar ou eliminar uma linha ou coluna, e alinhar uma coluna à esquerda, ao centro ou à direita. Selecione o alinhamento ativo novamente para o repor.
- **Lixo** — Elimina a tabela.
