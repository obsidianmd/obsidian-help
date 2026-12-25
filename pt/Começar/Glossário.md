---
permalink: glossary
---
Este glossário inclui terminologia comum do Obsidian.

## Alcunha

Uma **alcunha** é um tipo de [[#propriedade]] que define nomes alternativos para uma [[#nota]].

## Anexo

Um **anexo** é um [[Formatos de ficheiro aceites|formato de ficheiro aceite]] que foi criado fora do cofre e adicionado posteriormente.

## Comando

Um **comando** é uma ação que pode ser realizada selecionando-a a partir da [[Paleta de comando]] ou atribuindo-lhe um [[#atalho de teclado]].

## Incorporação

**Incorporar** significa substituir uma referência a conteúdo externo pelo próprio conteúdo, por exemplo, para incluir uma imagem na sua nota. Consulte também [[Incorporar ficheiros]].

## Metadados iniciais

Os metadados iniciais são uma forma de definir [[#propriedade|propriedades]] adicionando [YAML](https://yaml.org/) ou [JSON](https://www.json.org/) no topo da nota. Consulte também [[Propriedades#Formato das propriedades|Formato de propriedade]].

## Grafo

Um **grafo** é uma visualização que destaca ligações entre [[#nota|notas]]. Consulte também [[Visualização de diagrama de grafo]].

## Atalho de teclado

Um **atalho de teclado** é um atalho de teclado para um [[#comando]]. Consulte também [[Atalhos de teclado]] e [[Atalhos de teclado|Como usar atalhos de teclado]].

## Ligação

Uma **ligação** referencia outra nota ou ficheiro. Uma [[Ligações internas|ligação interna]] aponta para um ficheiro localizado no cofre atual. Uma [[Sintaxe de formatação básica#Ligações externas|ligação externa]] aponta para uma localização fora do cofre, tipicamente uma página web.

## Área principal

A **área principal** é a área central da aplicação Obsidian, onde edita principalmente as [[#nota|notas]].

## Markdown

Markdown é uma linguagem de marcação para formatar texto e o formato de ficheiro principal utilizado para notas no Obsidian, ficheiros `.md`. Consulte também [[Sintaxe de formatação básica]].

## Nota

Uma **nota** é um ficheiro Markdown dentro de um [[#cofre]].

## Plugin

Um **plugin** estende o Obsidian com funcionalidades adicionais.

- Os [[Plugins Base]] são escritos pela equipa do Obsidian e incluídos por predefinição.
- Os [[Plugins da comunidade]] são escritos por programadores de plugins de terceiros e precisam de ser [[Plugins da comunidade#Instalar um plugin da comunidade|instalados]] antes de os poder utilizar.

Pode [criar o seu próprio plugin](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin).

## Janela flutuante

Por predefinição, todas as notas dentro de um cofre abrem na mesma janela da aplicação. Uma **janela flutuante** permite abrir notas do mesmo cofre em janelas separadas, por exemplo para exibir num segundo ecrã.

Consulte também [[Janelas flutuantes]].

## Propriedade

As [[Propriedades|Propriedades]] definem informações adicionais sobre uma nota, como uma data de vencimento ou autor.

## Barra de ferramentas

A **barra de ferramentas** funciona como um contentor para ícones de ações frequentemente utilizadas.

Na versão de ambiente de trabalho, é a coluna vertical de botões com ícones na extremidade da aplicação. Pode ser ativada ou desativada em Definições → Interface, ou utilizando a [[Paleta de comando]].

Na versão móvel, é representada por um botão de menu ![[lucide-menu.svg#icon]] na [[#barra de estado]].

## Barra lateral

Uma área que contém [[#vista|vistas]] de apoio organizadas como [[#separador|separadores]]. Uma barra lateral pode ser dividida em múltiplos [[#grupo de separadores|grupos de separadores]].

O Obsidian para ambiente de trabalho tem duas barras laterais, uma de cada lado da [[#área principal]]. Ambas as barras laterais podem ser acedidas por ícones no canto superior esquerdo e superior direito na aplicação Obsidian, para além de deslizar para a esquerda ou direita. O ícone superior direito deve ser mantido premido para abrir a janela.

## Excerto

Um **excerto**, ou [[Fragmentos CSS|excerto CSS]], altera a aparência do Obsidian, tal como um [[#tema]]. Ao contrário dos temas, pode aplicar múltiplos excertos ao mesmo tempo.

## Barra de estado

A **barra de estado** na aplicação Obsidian mostra-lhe estatísticas e estados essenciais. Na versão de ambiente de trabalho, encontra-a no canto inferior direito, enquanto em dispositivos móveis, está posicionada ao longo da parte inferior da aplicação.


## Separador

Um **separador** contém uma [[#vista]]. Os separadores podem ser reposicionados dentro da [[#área principal]] e das [[#barra lateral|barras laterais]]. Consulte também [[Separadores]].

## Grupo de separadores

Um **grupo de separadores** é uma coleção de [[#separador|separadores]] na [[#área principal]]. Os separadores num grupo de separadores podem ser empilhados.

## Etiqueta

Uma **etiqueta** é uma palavra que começa com um cardinal (`#`), por exemplo `#livro`. As etiquetas são usadas principalmente para encontrar [[#nota|notas]] relacionadas.

## Tema

Um **tema** altera a aparência da aplicação Obsidian utilizando [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). Pode sobrepor partes de um tema utilizando [[#excerto|excertos]].

## Cofre

`Aliases: cofre local, dados locais`

Um **cofre** é uma pasta no seu sistema de ficheiros que contém [[#nota|notas]] e uma pasta `.obsidian` com configuração específica do Obsidian. Consulte também [[Como o Obsidian armazena dados]].

### Cofre remoto

`Aliases: Dados remotos`

Um [[Cofres locais e remotos|cofre remoto]] é uma cópia do seu cofre local que é mantida com o [[Introdução ao Obsidian Sync|Obsidian Sync]]. Os dados do cofre remoto são atualizados com base nas alterações aos dados locais.

## Vista

Uma **vista** apresenta informações, por exemplo a [[Pesquisar|vista de Pesquisa]].
