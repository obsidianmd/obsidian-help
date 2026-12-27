---
permalink: uri
---
O URI do Obsidian é um protocolo URI personalizado suportado pelo Obsidian que permite acionar várias ações, como abrir uma nota ou criar uma nota. O URI do Obsidian possibilita automação e fluxos de trabalho entre aplicações.

## Formato do URI

Os URIs do Obsidian utilizam o seguinte formato:

```
obsidian://action?param1=value&param2=value
```

O parâmetro `action` é a ação que pretende realizar. As ações disponíveis incluem:

- `open` para abrir uma nota.
- `new` para criar ou adicionar a uma nota existente.
- `daily` para criar ou abrir a sua nota diária.
- `unique` para criar uma nova nota única.
- `search` para abrir uma pesquisa.
- `choose-vault` para abrir o gestor de cofres.
- `capture` para abrir a Captura Rápida (apenas móvel).

> [!warning] Codificação
> Certifique-se de que os seus valores estão devidamente codificados em URI. Por exemplo, os caracteres de barra `/` devem ser codificados como `%2F` e os caracteres de espaço devem ser codificados como `%20`.
> 
 Isto é especialmente importante porque um caractere "reservado" incorretamente codificado pode comprometer a interpretação do URI. [Veja aqui para mais detalhes](https://en.wikipedia.org/wiki/Percent-encoding).

## Abrir nota

A ação `open` abre um cofre Obsidian, ou abre um ficheiro dentro desse cofre.

### Exemplos

- `obsidian://open?vault=my%20vault`
  Isto abre o cofre `my vault`. Se o cofre já estiver aberto, foca a janela.
- `obsidian://open?vault=ef6ca3e3b524d22f`
  Isto abre o cofre identificado pelo ID `ef6ca3e3b524d22f`.
- `obsidian://open?vault=my%20vault&file=my%20note`
  Isto abre a nota `my note.md` no cofre `my vault`, assumindo que o ficheiro existe.
- `obsidian://open?path=%2Fhome%2Fuser%2Fmy%20vault%2Fpath%2Fto%2Fmy%20note`
  Isto procurará qualquer cofre que contenha o caminho `/home/user/my vault/path/to/my note`. Depois, o resto do caminho é passado ao parâmetro `file`. Por exemplo, se existir um cofre em `/home/user/my vault`, então isto seria equivalente ao parâmetro `file` definido como `path/to/my note`.


> [!tip] Abrir um cabeçalho ou bloco
> Com a codificação URI adequada, pode navegar para um cabeçalho ou bloco dentro de uma nota. `Note%23Heading` navegaria para o cabeçalho chamado "Heading", enquanto `Note%23%5EBlock` navegaria para o bloco chamado "Block".

### Copiar um URL do Obsidian

O Obsidian pode construir um URI `open` para a nota ativa, para que não tenha de o escrever manualmente. A aplicação chama a isto um URL do Obsidian. Inclui o nome do cofre e o caminho para a nota.

Pode copiar o URL do Obsidian de qualquer uma destas formas.

- Na [[Paleta de comando|Paleta de comandos]], selecione **Copiar endereço do Obsidian**.
- Na nota, selecione **Mais opções** ![[lucide-more-horizontal.svg#icon]], e depois selecione **Copiar caminho → como URL do Obsidian**. Veja [[Menu de mais opções]].
- No desktop, clique com o botão direito num ficheiro no [[Explorador de ficheiros]], e depois selecione **Copiar caminho → como URL do Obsidian**.

### Parâmetros

- `vault` pode ser o nome do cofre ou o ID do cofre[^1].
- `file` pode ser um nome de ficheiro, ou um caminho desde a raiz do cofre até ao ficheiro especificado. Se a extensão do ficheiro for `md`, a extensão pode ser omitida.
- `path` um caminho absoluto do sistema de ficheiros para um ficheiro.
  - Usar este parâmetro substituirá tanto `vault` como `file`.
  - Isto fará com que a aplicação procure o cofre mais específico que contenha o caminho de ficheiro especificado.
  - Depois, o resto do caminho substitui o parâmetro `file`.
- `paneType` (opcional) determina onde a nota será aberta na interface.
  - se não estiver presente, o último separador ativo é substituído.
  - `paneType=tab` abre num novo separador.
  - `paneType=split` abre num novo grupo de separadores.
  - `paneType=window` abre numa janela flutuante (apenas Desktop).

## Criar nota

A ação `new` cria uma nova nota no cofre, opcionalmente com algum conteúdo.

### Exemplos

- `obsidian://new?vault=my%20vault&name=my%20note`
  Isto abre o cofre `my vault` e cria uma nova nota chamada `my note`.
- `obsidian://new?vault=my%20vault&file=path%2Fto%2Fmy%20note`
  Isto abre o cofre `my vault` e cria uma nova nota em `path/to/my note`.
- `obsidian://new?vault=my%20vault&file=my%20note&append=true&heading=Tasks&content=Buy%20milk`
  Isto abre o cofre `my vault` e adiciona `Buy milk` ao fim da secção `Tasks` em `my note`.

### Parâmetros

- `vault` pode ser o nome do cofre, ou o ID do cofre[^1]. Igual à ação `open`.
- `name` o nome do ficheiro a ser criado. Se for especificado, a localização do ficheiro será escolhida com base nas suas preferências de "Local padrão para novas notas".
- `file` um caminho absoluto do cofre, incluindo o nome. Substituirá `name` se especificado.
- `path` um caminho globalmente absoluto. Funciona de forma semelhante à opção `path` na ação `open`, que substituirá tanto `vault` como `file`.
- `paneType` (opcional) determina onde a nota será aberta na interface. Igual à ação `open`.
- `content` (opcional) o conteúdo da nota.
- `clipboard` (opcional) usa o conteúdo da área de transferência em vez de especificar `content`.
- `silent` (opcional) inclua este parâmetro se não quiser abrir a nova nota.
- `append` (opcional) inclua este parâmetro para acrescentar a um ficheiro existente, se existir, mesclando quaisquer propriedades.
- `prepend` (opcional) inclua este parâmetro para adicionar ao início de um ficheiro existente, se existir, mesclando quaisquer propriedades.
- `heading` (opcional) adiciona o conteúdo à secção sob este cabeçalho em vez do ficheiro inteiro. Requer `append` ou `prepend`.
- `spacing` (opcional) como o conteúdo é separado do conteúdo existente. Requer `append` ou `prepend`.
  - `spacing=auto` (predefinido) deixa uma linha em branco entre eles.
  - `spacing=newline` inicia o conteúdo numa nova linha.
  - `spacing=inline` adiciona o conteúdo sem quebra de linha.
- `overwrite` (opcional) substitui um ficheiro existente, se existir, mas apenas se nem `append` nem `prepend` estiver definido.
- `x-success` (opcional) veja [[#Usar parâmetros x-callback-url]].

## Criar ou abrir nota diária

A ação `daily` cria ou abre a sua nota diária. O plugin [[Notas diárias]] deve estar ativado.

### Exemplos

- `obsidian://daily?vault=my%20vault`
  Isto abre o cofre `my vault` e cria ou abre a nota diária.
- `obsidian://daily?vault=my%20vault&append=true&heading=Log&content=Called%20Sam`
  Isto abre o cofre `my vault` e adiciona `Called Sam` ao fim da secção `Log` na nota diária.

### Parâmetros

A ação `daily` aceita os mesmos parâmetros que a ação `new`.

## Nota Única

A ação `unique` cria uma nova nota única no cofre. O plugin [[Plugins/Criador de notas únicas|Criador de notas únicas]] deve estar ativado.

### Exemplos

- `obsidian://unique?vault=my%20vault`
  Isto abre o cofre `my vault` e cria uma nova nota única.
- - `obsidian://unique?vault=my%20vault&content=Hello%20World`
  Isto abre o cofre `my vault` e cria uma nova nota única com o conteúdo `Hello World`.

### Parâmetros

- `vault` pode ser o nome do cofre, ou o ID do cofre[^1]. Igual à ação `open`.
- `paneType` (opcional) determina onde a nota será aberta na interface. Igual à ação `open`.
- `content` (opcional) o conteúdo da nota.
- `clipboard` (opcional) usa o conteúdo da área de transferência em vez de especificar `content`.
- `x-success` (opcional) veja [[#Usar parâmetros x-callback-url]].

## Abrir pesquisa

A ação `search` abre a [[Pesquisar|Pesquisa]] no cofre especificado, e opcionalmente executa um termo de pesquisa.

### Exemplos

- `obsidian://search?vault=my%20vault`
  Isto abre o cofre `my vault` e abre a [[Pesquisar|Pesquisa]].
- `obsidian://search?vault=my%20vault&query=Obsidian`
  Isto abre o cofre `my vault`, abre a [[Pesquisar|Pesquisa]] e executa uma pesquisa por `Obsidian`.

### Parâmetros

- `vault` pode ser o nome do cofre, ou o ID do cofre[^1]. Igual à ação `open`.
- `query` (opcional) O termo de pesquisa a executar.

## Abrir o Gestor de Cofres

A ação `choose-vault` abre o [[Gerir cofres|gestor de cofres]].

### Exemplos

- `obsidian://choose-vault`

## Captura Rápida

A ação `capture` abre a [[Captura Rápida]] no móvel. Requer iOS ou iPadOS 26 ou posterior, ou Android 8.0 ou posterior.

### Exemplos

- `obsidian://capture`
  Isto abre a Captura Rápida para captura de texto utilizando a última localização de captura usada.
- `obsidian://capture?type=text&location=Inbox`
  Isto abre a Captura Rápida para captura de texto para a localização de captura chamada `Inbox`.
- `obsidian://capture?type=voice&location=Daily%20Notes`
  Isto abre a Captura Rápida e inicia a captura de voz para a localização de captura chamada `Daily Notes`.
- `obsidian://capture?type=showNewLocation`
  Isto abre a Captura Rápida diretamente no formulário de nova localização de captura.

### Parâmetros

- `type` (opcional) determina o modo de captura.
  - `type=text` (predefinido) abre a captura de texto.
  - `type=voice` abre a captura de voz e inicia a gravação.
  - `type=showNewLocation` abre o formulário de nova localização de captura.
- `location` (opcional) o nome de uma localização de captura guardada. Ignorado quando `type=showNewLocation`.

## Integrar com Hook

Esta ação de URI do Obsidian destina-se a ser utilizada com o [Hook](https://hookproductivity.com/).

### Exemplo

`obsidian://hook-get-address`

### Parâmetros

- `vault` (opcional) pode ser o nome do cofre, ou o ID do cofre[^1]. Se não for fornecido, será utilizado o cofre atual ou o último cofre em foco.
- `x-success` (opcional) veja [[#Usar parâmetros x-callback-url]].
- `x-error` (opcional) veja [[#Usar parâmetros x-callback-url]].

Se `x-success` estiver definido, esta API utilizará-o como x-callback-url. Caso contrário, copiará uma ligação Markdown da nota atualmente em foco para a área de transferência, como um URL `obsidian://open`.

## Usar parâmetros x-callback-url

Alguns endpoints aceitam os parâmetros x-callback-url `x-success` e `x-error`. Quando fornecido, o Obsidian fornecerá o seguinte ao callback `x-success`:

- `name` o nome do ficheiro, sem a extensão do ficheiro.
- `url` o URI `obsidian://` para este ficheiro.
- `file` (apenas desktop) o URL `file://` para este ficheiro.

Por exemplo, se o Obsidian receber
`obsidian://.....x-success=myapp://x-callback-url`, a resposta seria `myapp://x-callback-url?name=...&url=obsidian%3A%2F%2Fopen...&file=file%3A%2F%2F...`

## Formatos abreviados

Além dos formatos acima, existem mais dois formatos "abreviados" disponíveis para abrir cofres e ficheiros:

1. `obsidian://vault/my vault/my note` é equivalente a `obsidian://open?vault=my%20vault&file=my%20note`.
2. `obsidian:///absolute/path/to/my note` é equivalente a `obsidian://open?path=%2Fabsolute%2Fpath%2Fto%2Fmy%20note`.

## Resolução de problemas

### Registar o URI do Obsidian

No Windows e macOS, executar a aplicação uma vez deve ser suficiente para registar o protocolo URI do Obsidian no seu computador.

No Linux, é um processo muito mais complexo:

1. Certifique-se de que cria um ficheiro `obsidian.desktop`. [Veja aqui para mais detalhes](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files).
2. Certifique-se de que o seu ficheiro desktop especifica o campo `Exec` como `Exec=executable %u`. O `%u` é utilizado para passar os URIs `obsidian://` para a aplicação.
3. Se estiver a utilizar o instalador AppImage, poderá ter de o descompactar utilizando `Obsidian-x.y.z.AppImage --appimage-extract`. Depois certifique-se de que a diretiva `Exec` aponta para o executável descompactado.


[^1]: O ID do cofre é o código aleatório de 16 caracteres atribuído ao cofre, por exemplo `ef6ca3e3b524d22f`. Este ID é único por pasta no seu computador. O ID pode ser encontrado abrindo o alternador de cofres e clicando em "Copiar ID do cofre" no menu de contexto do cofre desejado.
