---
permalink: plugins/graph
publish: true
mobile: true
description: Visão de grafo é um plugin nativo que permite visualizar as relações entre as notas em seu cofre.
---
Visualização em grafo é um [[Plugins nativos|plugin nativo]] que permite visualizar as relações entre as notas em seu cofre.

Para abrir a Visualização em grafo, abra a [[Paleta de comandos]] e execute **Visualização em grafo: Abrir visualização em grafo**.

- Círculos representam notas, ou _nós_.
- Linhas representam [[Links internos]] entre dois nós.

Quanto mais nós referenciarem um determinado nó, maior ele fica.

Para interagir com notas no grafo:

- Passe o cursor sobre cada círculo para destacar as conexões daquela nota.
- Clique em uma nota no grafo para abri-la.
- Clique com o botão direito em uma nota para abrir um menu de contexto com as ações disponíveis para aquela nota.

Para navegar pelo grafo:

- Aumente ou diminua o zoom usando a roda de rolagem do mouse, ou usando as teclas `+` e `-`.
- Mova o grafo arrastando-o com o cursor do mouse, ou usando as teclas de seta.

Você pode manter Shift pressionado enquanto usa o teclado para acelerar os movimentos.

## Configurações

Para abrir as configurações do grafo, clique no ícone de engrenagem no canto superior direito da visualização em grafo.

Clique em **Restaurar configurações padrão** no canto superior direito da caixa de configurações para redefinir quaisquer alterações que você fizer.

### Filtros

Esta seção controla quais nós são exibidos no grafo.

- **Localizar arquivos** permite filtrar notas com base em um termo de busca. Para saber como escrever termos de busca mais avançados, consulte [[Pesquisa]].
- **Etiquetas** alterna se as etiquetas são exibidas no grafo.
- **Anexos** alterna se os anexos são exibidos no grafo.
- **Apenas arquivos existentes** alterna se notas que existem no seu cofre são exibidas. Como uma nota não precisa existir para ser vinculada, isso pode ajudar a limitar seu grafo às notas que você realmente tem no seu cofre.
- **Órfãos** alterna se notas sem nenhum link são exibidas.

> [!info] Arquivos ignorados
> Arquivos que correspondem aos seus padrões de [[Configurações#Arquivos ignorados|Arquivos ignorados]] não aparecerão na Visualização em grafo.

### Grupos

Crie grupos de notas para distingui-los uns dos outros usando cores.

Para criar um novo grupo:

1. Clique em **Novo grupo**.
2. Na caixa de busca, digite um termo de busca para as notas que você deseja adicionar ao grupo.
3. Clique no círculo colorido para dar uma cor ao grupo.

Para saber como escrever termos de busca mais avançados, consulte [[Pesquisa]].

### Exibição

Esta seção controla como visualizar nós e links no grafo.

- **Setas** alterna se a direção de cada link é exibida.
- **Limite para a visibilidade textual** controla a transparência do texto para o nome de cada nota.
- **Tamanho dos nós** controla o tamanho do círculo que representa cada nota.
- **Grossura dos links** controla a largura da linha de cada link.
- **Animar** inicia uma [[#Iniciar uma animação de lapso de tempo|animação de lapso de tempo]].

### Forças

Esta seção controla as forças que atuam sobre cada nó no grafo.

- **Força centrípeta** controla quão compacto o grafo é. Um valor mais alto cria um grafo mais circular.
- **Força de repulsão** controla o quanto um nó empurra outros nós para longe de si.
- **Força dos links** controla a tração de cada link. Se o link fosse um elástico, a força dos links controla quão apertado ou frouxo o elástico está.
- **Distância dos links** controla o comprimento das linhas entre cada nota.

## Iniciar uma animação de lapso de tempo

Notas e anexos aparecem em ordem cronológica com base no momento em que foram criados.

![[obsidian-graph-view.png#interface]]

## Grafo local

Para abrir uma visualização em grafo local, use o comando **Abrir grafo local**. Enquanto a Visualização em grafo mostra todas as notas do seu cofre, uma visualização em grafo local mostra as notas conectadas à nota ativa.

A visualização em grafo local pode usar todas as [[#Configurações]] disponíveis para a visualização em grafo global. Além disso, você pode alterar a profundidade do grafo local. Cada nível de profundidade mostrará notas conectadas às notas reveladas na profundidade anterior. Para controlar a profundidade do grafo local, use o controle deslizante na parte superior do painel de configurações de filtro do grafo local.
