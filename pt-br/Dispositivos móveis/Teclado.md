---
permalink: keyboard
publish: true
mobile: true
description: 'Use e personalize a barra de ferramentas do editor, o teclado de formatação e o Gamepad Markdown no celular.'
---
No [[iOS e iPadOS|iOS]] e [[Android]], o Obsidian adiciona uma barra de ferramentas acima do teclado do sistema, e dois teclados para edição Markdown:

- A [[#Barra de ferramentas do editor|barra de ferramentas do editor]] insere links e anexos, e executa comandos.
- O [[#Teclado de formatação|teclado de formatação]] estiliza o texto.
- O [[#Gamepad Markdown]] move o cursor, seleciona texto e edita blocos e tabelas.

## Barra de ferramentas do editor

A barra de ferramentas do editor é a fileira de botões acima do teclado. Deslize para a esquerda ou direita na barra de ferramentas para ver mais botões.

![[ios-editor-toolbar.png|386]]

Por padrão, ela possui estes botões:

- ![[lucide-paperclip.svg#icon]] **Inserir anexo** adiciona um arquivo, desenho, digitalização ou foto. Veja [[Anexos#Adicionar um anexo no celular|Adicionar um anexo no celular]].
- ![[lucide-command.svg#icon]] **Comandos** abre uma lista pesquisável de comandos.
- ![[lucide-link.svg#icon]] **Adicionar link** adiciona um [[Links internos|link interno]]. Pressione e segure para adicionar uma incorporação ou um link externo.
- ![[lucide-undo-2.svg#icon]] **Desfazer** e ![[lucide-redo-2.svg#icon]] **Refazer** avançam e retrocedem nas suas edições.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Teclado de formatação** abre o [[#Teclado de formatação|teclado de formatação]].
- ![[lucide-list-plus.svg#icon]] **Teclado de blocos** abre o [[#Gamepad Markdown]].
- **Opções contextuais** dependem de onde seu cursor está.

### Opções contextuais

A barra de ferramentas adiciona botões quando seu cursor está em um destes blocos:

- **Lista** — Recuar ou diminuir recuo do item, movê-lo para cima ou para baixo, ou alterar o tipo de lista.
- **Tabela** — Adicionar ou excluir linhas e colunas, ou mover uma linha para cima ou para baixo.
- **Bloco de código** — Escolher a linguagem.
- **Frase de destaque** — Escolher o tipo.

### Personalizar a barra de ferramentas do editor

1. Abra **[[Configurações]] → Interface → Barra de ferramentas do editor**.
2. Arraste um botão para movê-lo, ou remova os que você não usa.
3. Selecione **Adicionar um comando...** para adicionar um botão para um comando.

Para restaurar um botão padrão, selecione-o em **Padrões**. Para desfazer todas as suas alterações, selecione **Restaurar padrão**.

### Personalizar a lista de comandos

O botão **Comandos** lista seus comandos escolhidos primeiro, seguidos pelos outros que você pode executar. Para escolher quais vêm primeiro:

1. Abra **[[Configurações]] → Interface → Comandos do editor**.
2. Em **Comandos**, arraste os comandos para reordená-los, ou remova os que você não usa.
3. Para adicionar um comando de edição, selecione-o em **Mais comandos**. Para adicionar qualquer outro comando, selecione **Adicionar um comando...**.

## Alternar teclados

O teclado de formatação e o Gamepad Markdown substituem o teclado do sistema. Enquanto edita uma nota, use os botões na barra de ferramentas do editor:

- Selecione ![[obsidian-icon-upper-lowercase.svg#icon]] para abrir o teclado de formatação.
- Selecione ![[lucide-list-plus.svg#icon]] para abrir o Gamepad Markdown. Nas configurações, este botão é chamado **Teclado de blocos**.
- Deslize para a esquerda ou direita nas teclas para alternar entre os dois. No Gamepad, inicie o deslize fora dos pads.
- Selecione o mesmo botão novamente para retornar ao teclado do sistema.

Se você não vir esses botões, [[#Personalizar a barra de ferramentas do editor|adicione-os de volta à barra de ferramentas]].

## Teclado de formatação

Selecione o texto e depois selecione uma tecla para formatá-lo. Se nada estiver selecionado, o formato se aplica à palavra no cursor ou ao próximo texto que você digitar.

![[ios-formatting-keyboard.png|400]]

- **Títulos** — Transforma a linha em um título, ou de volta em texto normal.
- **Texto** — Negrito, itálico, tachado, código e destaque. Escolha a cor do destaque com a tecla ao lado.
- **Listas** — Listas com marcadores, numeradas e de tarefas. Recuar ou diminuir recuo de um item.
- **Links** — Adicionar um [[Links internos|link interno]] ou link externo. O teclado do sistema retorna para que você possa digitar.
- **Matemática e notas de rodapé** — Adicionar matemática inline ou uma [[Sintaxe de formatação básica#Notas de rodapé|nota de rodapé]].

Selecione uma tecla destacada novamente para remover essa formatação.

## Gamepad Markdown

O Gamepad Markdown é disposto como um controle de jogo, com um pad em cada lado e teclas entre eles.

![[ios-markdown-gamepad.png|400]]

- **Pad direito** — Move o cursor para cima, baixo, esquerda ou direita. Segure uma direção para continuar movendo.
- **Pad esquerdo** — Move a linha para cima ou para baixo, e recua ou diminui o recuo.
- **Teclas do meio** — Transforma a linha em uma lista ou citação, ou insere uma [[Frases de Destaque|frase de destaque]], bloco de código, bloco matemático, incorporação ou tabela. Escolha o tipo de frase de destaque ou linguagem de código com a tecla ao lado.
- **Lixeira** — Exclui o parágrafo.
- **Selecionar** — Ativa ou desativa a seleção. Esta tecla fica ao lado da **Lixeira**.

### Selecionar texto

Quando a seleção está ativada, os pads e as teclas mudam:

![[ios-markdown-gamepad-select.png|400]]

- O pad esquerdo move o início da seleção, e o pad direito move o fim.
- As teclas do meio cortam, copiam e colam.
- **Selecionar bloco** seleciona o bloco no cursor. A tecla então muda para **Selecionar tudo** para a nota inteira, e depois para **Desselecionar tudo**. Em uma célula de tabela, seleciona o texto da célula.
- **Lixeira** exclui o texto selecionado.

A seleção também é desativada quando você fecha o teclado.

### Editar tabelas

Quando seu cursor está em uma [[Sintaxe de formatação avançada#Tabelas|tabela]], as teclas mudam para controles de tabela:

![[ios-markdown-gamepad-table.png|400]]

- **Pad esquerdo** — Move a linha para cima ou para baixo, ou a coluna para a esquerda ou direita.
- **Teclas do meio** — Adicionar, duplicar ou excluir uma linha ou coluna, e alinhar uma coluna à esquerda, ao centro ou à direita. Selecione o alinhamento ativo novamente para redefini-lo.
- **Lixeira** — Exclui a tabela.
