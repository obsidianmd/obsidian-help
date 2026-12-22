---
permalink: ios
aliases:
  - Obsidian/Aplicativo iOS
  - Obsidian para iOS e iPadOS
---
O aplicativo móvel Obsidian para iOS e iPadOS traz recursos poderosos de anotações para seu iPhone e iPad. Você pode baixá-lo na [Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Esta página aborda recursos específicos do iOS, incluindo widgets, integração com Siri e Atalhos.

## Sincronização

Para informações sobre sincronizar notas entre dispositivos, consulte [[Sincronizar suas notas entre dispositivos]].

## Widgets

O Obsidian para iOS oferece vários widgets para realizar ações rápidas no seu cofre.

> [!note] Nota
> Widgets estão disponíveis no iOS e iPadOS 18 e superior.
> Widgets não estão disponíveis ao usar "Exigir Face ID" para desbloquear o aplicativo.


### Widgets da Tela de Bloqueio e Central de Controle

Os widgets da Tela de Bloqueio e Central de Controle permitem:
- Abrir Captura Rápida
- Criar uma nova nota
- Abrir uma nota específica
- Abrir nota diária
- Abrir pesquisa
- Abrir o Obsidian

### Widgets da Tela Inicial

Os widgets da Tela Inicial permitem:
- Abrir Captura Rápida
- Criar uma nota
- Visualizar uma nota
- Abrir sua nota diária

### Personalizando widgets

Você pode personalizar widgets para se adequar ao seu fluxo de trabalho, como escolher qual cofre usar ou especificar uma nota particular para abrir.

- **Widgets da Tela Inicial:** Toque e segure o widget, depois selecione **Editar Widget**.
- **Widgets da Tela de Bloqueio:** Toque e segure sua Tela de Bloqueio, toque em **Personalizar**, selecione a Tela de Bloqueio e depois toque no widget que deseja personalizar.
- **Widgets da Central de Controle:** Abra a Central de Controle, toque no botão **+** no canto superior esquerdo para começar a editar, depois toque no widget que deseja personalizar.

Opções de configuração do widget **Nova Nota**:

![[ios-new-note-configuration.png|400]]

Opções de configuração do widget **Visualizar Nota**:

![[ios-view-note-configuration.png|400]]

## Captura Rápida

A Captura Rápida permite salvar texto no seu cofre a partir dos widgets da Tela de Bloqueio, Central de Controle, Tela Inicial ou Atalhos, sem esperar o cofre carregar. Dependendo do local de captura selecionado, a Captura Rápida pode criar uma nova nota ou adicionar o texto a uma nota existente.

![[ios-quick-capture-view.png|400]]

> [!note] Nota
> A Captura Rápida requer o Obsidian 1.14 ou posterior e iOS ou iPadOS 26 ou posterior.

Para capturar texto:

1. Adicione o widget **Captura Rápida** à sua Tela de Bloqueio, Central de Controle ou Tela Inicial.
2. Toque no widget para abrir a Captura Rápida.
3. Insira seu texto.
4. Para alterar onde o texto será salvo, toque no local de captura na parte superior da tela e selecione outro local.
5. Toque na marca de verificação para salvar o texto.

**Nota**: Se as Atividades ao Vivo estiverem ativadas, a nota de captura rápida também aparece na Tela de Bloqueio e, em modelos de iPhone compatíveis, na Dynamic Island. Toque na barra ou na Atividade ao Vivo para continuar editando.

![[ios-quick-capture-live-activity.png|400]]

### Captura por Voz

A Captura por Voz permite gravar uma nota de voz com a Captura Rápida. O Obsidian transcreve o que você diz enquanto fala e pode salvar a gravação no seu cofre junto com a transcrição.

Para capturar uma nota de voz:

1. Abra a Captura Rápida e toque no botão do microfone no canto inferior esquerdo. A gravação começa imediatamente.
2. Fale sua nota. A transcrição aparece na área de texto enquanto você fala, e você pode editá-la a qualquer momento.
3. Toque no botão de gravação na parte inferior da tela para pausar, e toque novamente para retomar.
4. Toque na marca de verificação para salvar a transcrição e a gravação no local de captura selecionado.

![[ios-voice-capture.png|400]]

Você também pode iniciar a gravação diretamente de um widget. Ao personalizar um widget de Captura Rápida, escolha uma ação na seção **Captura por Voz**.

A gravação continua se você minimizar a Captura Rápida ou bloquear seu dispositivo. Durante a gravação, a Tela de Bloqueio e a Dynamic Island mostram a transcrição ao vivo e um temporizador. Toque no temporizador para pausar ou retomar a gravação.

![[ios-voice-capture-live-activity.png|400]]

#### Configurações da Captura por Voz

Para alterar as configurações da Captura por Voz, toque no ícone de engrenagem na parte superior da tela enquanto estiver na Captura por Voz.

- **Idioma**: O idioma usado para transcrição. Consulte [[#Idiomas suportados]]. Selecione **Nenhum** para desativar a transcrição e gravar apenas áudio.
- **Microfone**: O microfone usado para gravação, como o microfone integrado ou um fone de ouvido conectado.
- **Salvar Arquivo de Áudio**: Se a gravação deve ser salva no seu cofre.
- **Áudio de Outros Apps**: O que acontece com música ou outro áudio que estiver tocando quando você gravar: **Continuar Tocando**, **Diminuir Volume** ou **Pausar**. As alterações se aplicam a partir da próxima gravação.

#### Idiomas suportados

A Captura por Voz pode transcrever fala nos seguintes idiomas. Alguns dispositivos suportam menos idiomas, e os idiomas disponíveis podem mudar com atualizações do iOS. Se o seu idioma não estiver disponível, você ainda pode gravar áudio sem transcrição.

- Bangla
- Cantonês
- Chinês
- Inglês
- Francês
- Alemão
- Guzerate
- Hindi
- Italiano
- Japonês
- Canarês
- Caxemiri
- Coreano
- Maithili
- Malaiala
- Marata
- Nepalês
- Oriá
- Português
- Panjabi
- Espanhol
- Tâmil
- Télugo
- Urdu

### Locais de captura

Os locais de captura determinam onde a Captura Rápida salva seu texto. Um local de captura pode:

- Criar uma nova nota em uma pasta selecionada, com um modelo opcional e nome de nota personalizado.
- Adicionar o texto ao final ou início da sua nota diária.
- Adicionar o texto ao final ou início de uma nota marcada.
- Adicionar o texto ao final ou início de outra nota que você selecionar.

Para criar um local de captura:
1. Abra a Captura Rápida.
2. Toque no local de captura na parte superior da tela.
3. Toque no botão mais (+).
4. Selecione um comportamento e configure quaisquer definições opcionais.
5. Toque em **Salvar**.

Você também pode usar **Abrir Nota após Captura** para escolher se o Obsidian abre a nota de destino após salvar a captura.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Modelos da Captura Rápida

Você pode aplicar um modelo para formatar o texto capturado. Os modelos da Captura Rápida suportam os seguintes marcadores de posição:

| Marcador de posição | Descrição |
| --- | --- |
| `{{content}}` | Texto capturado |
| `{{date}}` | Data atual |
| `{{time}}` | Hora atual |
| `{{latitude}}` | Latitude atual |
| `{{longitude}}` | Longitude atual |
| `{{shortAddress}}` | Forma abreviada do endereço atual |
| `{{fullAddress}}` | Endereço atual completo |
| `{{googleMapsLink}}` | Link do Google Maps para a localização atual |
| `{{appleMapsLink}}` | Link do Apple Maps para a localização atual |
| `{{openStreetMapLink}}` | Link do OpenStreetMap para a localização atual |

Para configurar um widget de Captura Rápida para um local de captura específico, use os passos em [[#Personalizando widgets]]. Os widgets da Tela Inicial podem exibir múltiplos locais de captura.

![[ios-quick-capture-widget.png|400]]

## Atalhos

O Obsidian se integra com o aplicativo Atalhos da Apple, permitindo criar automações poderosas. Os atalhos disponíveis incluem:

- **Captura Rápida** — Abrir a Captura Rápida usando um local de captura configurado
- **Abrir Marcador** - Abrir uma nota marcada do seu cofre
- **Abrir Nova Nota** — Criar uma nova nota no seu cofre
- **Abrir Nota Diária** — Ir diretamente para a nota diária de hoje
- **Capturar na Nota Diária** — Adicionar texto ao final ou início da nota diária sem abrir o aplicativo Obsidian
- **Capturar no Marcador** — Adicionar texto ao final ou início de uma nota marcada sem abrir o aplicativo Obsidian
- **Obter Nota Marcada** — Obtém o texto de uma nota marcada
- **Obter Nota Diária** — Obtém o texto de uma nota diária
- **Pesquisar Cofre** — Pesquisar seu cofre por uma palavra-chave
- **Marcar Link** — Adicionar um link da web aos seus marcadores
- **Abrir Obsidian** — Abre o Obsidian

Os atalhos de captura são particularmente úteis para anotações rápidas, pois permitem adicionar conteúdo a uma nota em segundo plano.

## Folha de Compartilhamento

A Folha de Compartilhamento do Obsidian permite capturar conteúdo de páginas web. Também funciona com aplicativos como YouTube e outras redes sociais.

> [!note]
> - A Folha de Compartilhamento nativa está disponível no iOS e iPadOS 18 e superior.
> - Os recursos da Folha de Compartilhamento descritos nesta seção requerem o Obsidian 1.13.0 ou posterior.

Use a Folha de Compartilhamento para enviar rapidamente conteúdo de outro aplicativo para o Obsidian:
1. Em outro aplicativo, toque no botão **Compartilhar**.
2. Selecione **Obsidian**.
3. Escolha um Local.
4. Revise ou edite o conteúdo capturado.
5. Toque em **Salvar**.

![[ios-share-sheet-extension.png|400]]

### Locais

Os Locais permitem decidir para onde o conteúdo compartilhado deve ir antes de salvá-lo.

Os Locais podem capturar para:
- **Nova nota** — Criar uma nova nota em um cofre ou pasta.
- **Nota diária** — Adicionar conteúdo ao final ou início da nota diária de hoje.
- **Nota marcada** — Adicionar conteúdo ao final ou início de uma nota marcada.
- **Nota** — Escolher uma nota existente no seu cofre.
- **Novo marcador** — Salvar uma URL compartilhada nos marcadores do Obsidian.

![[ios-share-sheet-locations.png|400]]

### Personalizando Locais

Você pode criar Locais para fluxos de trabalho comuns, como salvar artigos em uma caixa de entrada, adicionar citações à sua nota diária ou adicionar links aos marcadores.

Para personalizar Locais:

1. Abra o Obsidian a partir da Folha de Compartilhamento do iOS.
2. Toque no Local atual na barra de ferramentas.
3. Toque no botão **+** para criar um novo Local, ou selecione um Local existente para editar.
4. Escolha o cofre, comportamento e configurações opcionais.

Dependendo do tipo de `Comportamento`, você pode configurar opções como:
- Pasta
- Modelo
- Grupo de marcadores
- Posição de adicionar ao final ou início
- Se os links compartilhados capturam o **Texto Completo** ou apenas a **URL**

![[ios-share-sheet-add-location.png|400]]

### Usando um Modelo ao Compartilhar

Você pode usar um modelo ao compartilhar conteúdo da Folha de Compartilhamento. Os modelos permitem formatar o conteúdo web capturado com detalhes como título da página, autor, site de origem e data de publicação.

Para configurar um Local com um modelo:

1. Abra o Obsidian a partir da Folha de Compartilhamento do iOS.
2. Toque no Local atual na barra de ferramentas.
3. Toque no botão **+** para criar um novo Local.
4. Insira um nome para o Local.
5. Selecione um cofre.
6. Defina **Comportamento** como **Nova Nota**.
7. Na seção **Opcional**, toque em **Modelo**.
8. Selecione uma nota do seu cofre para usar como modelo.
9. Toque em **Salvar** para salvar o Local.

![[ios-share-sheet-set-template.png|400]]

Quando você compartilhar um link usando este Local, o Obsidian aplica o modelo primeiro e depois adiciona o conteúdo compartilhado.

Marcadores de posição de modelo suportados:

| Marcador de posição | Descrição |
| --- | --- |
| `{{author}}` | Autor do artigo |
| `{{description}}` | Descrição ou resumo do artigo |
| `{{domain}}` | Nome de domínio do site |
| `{{favicon}}` | URL do favicon do site |
| `{{image}}` | URL da imagem principal do artigo |
| `{{published}}` | Data de publicação do artigo, usando o formato de data padrão |
| `{{published: YYYY-MM-DD}}` | Data de publicação usando um formato de data personalizado |
| `{{site}}` | Nome do site |
| `{{title}}` | Título do artigo |
| `{{url}}` | URL do artigo |
| `{{wordCount}}` | Número total de palavras no conteúdo extraído |

Você também pode usar marcadores de posição padrão de data e hora do modelo:

| Marcador de posição | Descrição |
| --- | --- |
| `{{date}}` | Data atual |
| `{{date: YYYY-MM-DD}}` | Data atual usando um formato personalizado |
| `{{time}}` | Hora atual |
| `{{time: HH:mm}}` | Hora atual usando um formato personalizado |

## Integração com Siri

Você pode usar comandos de voz da Siri para interagir com o Obsidian:

- "Capturar usando Obsidian"
- "Capturar no Obsidian"
- "Abrir minha nota diária no Obsidian"
- "Pesquisar no Obsidian"

## Integração com Spotlight

Quando você pesquisar por "Obsidian" no Spotlight do iOS, verá ações rápidas:
- Nova Nota
- Pesquisar
- Nota Diária
