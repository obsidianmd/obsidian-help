---
permalink: embeds
cssclasses:
  - soft-embed
aliases:
  - Vinculando notas e arquivos/Incorporando arquivos
---
Arquivos incorporados exibem seu conteúdo inline em uma nota e permanecem atualizados quando o arquivo de origem é alterado.

Para incorporar um arquivo no seu cofre, adicione um ponto de exclamação (`!`) na frente de um [[Links internos|Link interno]]. Você pode incorporar arquivos em qualquer um dos [[Formatos de arquivo aceitos]].

> [!tip]- Incorporar ao arrastar e soltar
> No desktop, você também pode arrastar e soltar arquivos suportados diretamente na sua nota para incorporá-los automaticamente.

## Incorporar uma nota em outra nota

Para incorporar uma nota:

```md
![[Links internos]]
```

Você também pode incorporar [[Links internos#Vincular a um cabeçalho em uma nota|cabeçalhos]] e [[Links internos#Vincular a um bloco em uma nota|blocos]] específicos.

```md
![[Links internos#^b15695]]
```

O texto abaixo é um exemplo de um bloco incorporado:

![[Links internos#^b15695]]

## Incorporar uma imagem em uma nota

Para incorporar uma imagem:

```md
![[Engelbart.jpg]]
```

![[Engelbart.jpg#outline]]

Você pode alterar as dimensões da imagem adicionando `|640x480` ao destino do link, onde 640 é a largura e 480 é a altura.

```md
![[Engelbart.jpg|100x145]]
```

Se você especificar apenas a largura, a imagem será redimensionada proporcionalmente. Por exemplo, `![[Engelbart.jpg|100]]`.

![[Engelbart.jpg#outline|100]]

Você também pode incorporar uma imagem hospedada externamente usando um link Markdown. Você pode controlar a largura e a altura usando a mesma sintaxe de um link wiki.

```md
![250](https://publish-01.obsidian.md/access/f786db9fac45774fa4f0d8112e232d67/Attachments/Engelbart.jpg)
```

![250](https://publish-01.obsidian.md/access/f786db9fac45774fa4f0d8112e232d67/Attachments/Engelbart.jpg)

### Inverter uma imagem no modo escuro

Adicione `#invert` ao destino do link para inverter as cores de uma imagem no modo escuro. Isso mantém a tinta preta em um fundo transparente legível, como em um desenho ou diagrama.

```md
![[Drawing.png#invert]]
```

Para também definir a largura, adicione-a após `#invert`. Por exemplo, `![[Drawing.png#invert|300]]`.

## Incorporar um arquivo de áudio em uma nota

Para incorporar um arquivo de áudio:

```md
![[Excerpt from Mother of All Demos (1968).ogg]]
```

![[Excerpt from Mother of All Demos (1968).ogg]]

## Incorporar um PDF em uma nota

Para incorporar um PDF:

```md
![[Document.pdf]]
```

Você também pode abrir uma página específica no PDF adicionando `#page=N` ao destino do link, onde `N` é o número da página:

```md
![[Document.pdf#page=3]]
```

Você também pode especificar a altura em pixels para o visualizador de PDF incorporado adicionando `#height=[number]` ao link. Por exemplo:

```md
![[Document.pdf#height=400]]
```

Para combinar as opções de página e altura, separe-as com `&`:

```md
![[Document.pdf#page=3&height=400]]
```

Para mais informações sobre visualização e pesquisa de PDFs, consulte [[PDFs]].

## Incorporar um canvas em uma nota

Para incorporar um [[Canvas|canvas]]:

```md
![[Meu canvas.canvas]]
```

> [!info]+ Incorporações de canvas mostram apenas formas
> Canvas incorporados exibem formas, mas não o texto dentro dos cartões. Para visualizar o canvas completo, abra-o diretamente.

## Incorporar uma lista em uma nota

Para incorporar uma lista de uma nota diferente, primeiro adicione um [[Links internos#Vincular a um bloco em uma nota|identificador de bloco]] à sua lista:

```md

- item da lista 1
- item da lista 2

^my-list-id
```

Em seguida, vincule à lista usando o identificador de bloco:

```md
![[Minha nota#^my-list-id]]
```

## Incorporar resultados de pesquisa

![[Pesquisa#Incorporar resultados de pesquisa em uma nota]]
