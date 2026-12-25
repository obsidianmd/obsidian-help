---
permalink: ribbon
publish: true
mobile: true
description: 'Aprenda como usar a faixa de opções, um espaço para comandos comuns no Obsidian, e personalizá-la no desktop e no celular.'
---
A faixa de opções funciona como um espaço para comandos comuns dentro do Obsidian.

No desktop, ela está localizada na [[Barra lateral#Abrir barras laterais escondidas|barra lateral esquerda]] e permanece visível mesmo quando a barra lateral esquerda está fechada. Novos cofres ocultam a faixa de opções no desktop. Para ativá-la, consulte [[#Mostrar a faixa de opções]].

Em tablets, ela fica à esquerda, como no desktop, quando **Mostrar a faixa de opções** está ativado. Celulares não possuem faixa de opções por padrão. Execute suas ações a partir da [[Paleta de comandos]], ou adicione-as à [[Navegação#Barra de navegação|barra de navegação]].

## Ações

Cada ação é representada por um ícone na faixa de opções. Passar o mouse sobre esses ícones exibirá uma dica de ferramenta, enquanto selecioná-los ativará a ação associada. No celular, você pode tocar nesses ícones para ativá-los.

Quando a faixa de opções está oculta, você pode executar a maioria de suas ações a partir da [[Paleta de comandos]]. O alternador de cofres, a ajuda e as [[Configurações]] estão no [[Gerenciar cofres|Perfil do cofre]] na parte inferior da barra lateral esquerda.

## Personalizar a faixa de opções

O leiaute personalizado da sua faixa de opções é lembrado entre sessões. Ele sincroniza com outros dispositivos e o aplicativo móvel quando as configurações do aplicativo (nos arquivos `workspace.json` e `workspace-mobile.json`) são sincronizadas.

### Desktop

Na versão desktop, você pode personalizar a faixa de opções da seguinte forma:

- Reorganize a ordem das ações da faixa de opções arrastando e soltando os ícones.
- Para ocultar ações específicas, clique com o botão direito em um espaço vazio dentro da faixa de opções e desmarque as ações que deseja ocultar.

#### Esconder a faixa de opções

Você pode esconder a faixa de opções de qualquer uma destas maneiras:

- Clique com o botão direito na faixa de opções e selecione **Esconder faixa de opções**.
- No menu do aplicativo, selecione **Visualização** → **Faixa de opções**.
- Abra **[[Configurações]]** → **Interface**, e desative **Mostrar a faixa de opções**.

#### Mostrar a faixa de opções

Para mostrar a faixa de opções no lado esquerdo da janela, use qualquer uma destas opções:

- No menu do aplicativo, selecione **Visualização** → **Faixa de opções**.
- Clique com o botão direito no botão de alternância da barra lateral esquerda ![[obsidian-icon-side-bar-left.svg#icon]] e selecione **Faixa de opções**.
- Abra **[[Configurações]]** → **Interface**, e ative **Mostrar a faixa de opções**.

> [!tip] CSS personalizado
> Se você está usando um tema da comunidade ou CSS personalizado, certifique-se de que ele não oculte a faixa de opções por meio de regras de estilo personalizadas.

### Celular

> [!note] Interface nativa
> Em celulares, essas configurações só aparecem quando a [[Aplicativo móvel#Interface nativa|interface nativa]] está desativada. Para abrir o menu da faixa de opções, selecione **Abrir menu** ![[lucide-menu.svg#icon]] no final da barra de navegação.

Na versão móvel do Obsidian, você pode realizar ações de acesso rápido, reorganizar itens e personalizar o menu da faixa de opções. Para acessar essas personalizações, siga estes passos:

1. Abra as **[[Configurações]]** do Obsidian ![[lucide-cog.svg#icon]].
2. Selecione **Interface**.
3. Selecione **Configuração da faixa de opções**.

#### Acesso rápido

Por padrão, a opção de acesso rápido está definida como "Abrir a faixa de opções" com um *toque curto*. Se você escolher outra opção como seu acesso rápido:

- A opção selecionada será acionada com um *toque curto*.
- O acesso ao menu da faixa de opções mudará para um *toque longo*.

> [!info] As opções de acesso rápido dependem das configurações do Obsidian e dos plugins nativos que você ativou.

#### Reorganizar e visibilidade

Para alterar a ordem dos itens no menu da faixa de opções, pressione e segure o botão de **arrastar e soltar** ![[lucide-menu.svg#icon]] e mova o item selecionado para cima ou para baixo.

Você pode mostrar ou ocultar itens no menu da faixa de opções usando os botões vermelho **remover** ![[lucide-minus-circle.svg#icon]] ou verde **adicionar** ![[lucide-plus-circle.svg#icon]] para alternar sua visibilidade.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
