---
permalink: ribbon
publish: true
mobile: true
description: 'Aprenda a usar a faixa de opções, um espaço para comandos comuns no Obsidian, e a personalizá-la no desktop e no celular.'
---
O friso funciona como um espaço para comandos comuns dentro do Obsidian.

No computador, está localizado na [[Barra lateral#Abrir barras laterais ocultas|Barra lateral esquerda]] e permanece visível mesmo quando a Barra lateral esquerda está fechada. Os novos cofres ocultam o friso no computador. Para o ativar, consulte [[#Mostrar o friso]].

Nos tablets, está à esquerda, como no computador, quando **Mostrar friso** está ativado. Os telemóveis não têm friso por predefinição. Execute as suas ações a partir da [[Paleta de comando]], ou adicione-as à [[Navegação#Barra de navegação|barra de navegação]].

## Ações

Cada ação é representada por um ícone no friso. Ao passar o cursor sobre estes ícones será apresentada uma dica, enquanto selecioná-los ativará a ação associada. No móvel, pode tocar nestes ícones para os ativar.

Quando o friso está oculto, pode executar a maioria das suas ações a partir da [[Paleta de comando]]. O alternador de cofres, a ajuda e as [[Definições]] estão no [[Gerir cofres|Perfil do cofre]] na parte inferior da barra lateral esquerda.

## Personalizar o friso

O esquema personalizado do friso é memorizado entre sessões. Sincroniza com outros dispositivos e a aplicação móvel quando as definições da aplicação (nos ficheiros `workspace.json` e `workspace-mobile.json`) são sincronizadas.

### Computador

Na versão de computador, pode personalizar o friso da seguinte forma:

- Reorganizar a ordem das ações do friso arrastando e largando os ícones.
- Para ocultar ações específicas, clique com o botão direito num espaço vazio dentro do friso e desmarque as ações que pretende ocultar.

#### Ocultar o friso

Pode ocultar o friso de qualquer uma destas formas:

- Clique com o botão direito no friso e selecione **Ocultar friso**.
- No menu da aplicação, selecione **Vista** → **Friso**.
- Abra **[[Definições]]** → **Interface** e desative **Mostrar friso**.

#### Mostrar o friso

Para mostrar o friso no lado esquerdo da janela, utilize qualquer uma destas opções:

- No menu da aplicação, selecione **Vista** → **Friso**.
- Clique com o botão direito no botão de alternância da barra lateral esquerda ![[obsidian-icon-side-bar-left.svg#icon]] e selecione **Friso**.
- Abra **[[Definições]]** → **Interface** e ative **Mostrar friso**.

> [!tip] CSS personalizado
> Se está a utilizar um tema da comunidade ou CSS personalizado, certifique-se de que não oculta o friso através de regras de estilo personalizadas.

### Móvel

> [!note] Interface nativa
> Nos telemóveis, estas definições só aparecem quando a [[Aplicação móvel#Interface nativa|interface nativa]] está desativada. Para abrir o menu do friso, selecione **Abrir menu** ![[lucide-menu.svg#icon]] no final da barra de navegação.

Na versão móvel do Obsidian, pode realizar ações de acesso rápido, reorganizar itens e personalizar o menu do friso. Para aceder a estas personalizações, siga estes passos:

1. Abra as **[[Definições]]** do Obsidian ![[lucide-cog.svg#icon]].
2. Selecione **Interface**.
3. Selecione **Configuração do menu do friso**.

#### Acesso rápido

Por predefinição, a opção de acesso rápido está definida como "Abrir menu do friso" com um *toque curto*. Se escolher outra opção como acesso rápido:

- A opção selecionada será acionada com um *toque curto*.
- O acesso ao menu do friso mudará para um *toque longo*.

> [!info] As opções de acesso rápido dependem das definições do Obsidian e dos plugins base que tem ativados.

#### Reorganizar e visibilidade

Para alterar a ordem dos itens no menu do friso, pressione e mantenha premido o botão de **arrastar e largar** ![[lucide-menu.svg#icon]] e mova o item selecionado para cima ou para baixo.

Pode mostrar ou ocultar itens no menu do friso utilizando o botão vermelho de **remover** ![[lucide-minus-circle.svg#icon]] ou o botão verde de **adicionar** ![[lucide-plus-circle.svg#icon]] para alternar a sua visibilidade.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
