---
permalink: share-sheet
description: Capture conteúdo de páginas da web e outros aplicativos para o seu cofre do Obsidian usando a Folha de Compartilhamento.
---
A Folha de Partilha do Obsidian permite-lhe capturar conteúdo de páginas web. Também funciona com aplicações como o YouTube e outras redes sociais.

## iOS

> [!note]
> - A Folha de Partilha nativa está disponível no iOS e iPadOS 18 e superior.
> - As funcionalidades da Folha de Partilha descritas nesta secção requerem o Obsidian 1.13.0 ou posterior.

Utilize a Folha de Partilha para enviar rapidamente conteúdo de outra aplicação para o Obsidian:

1. Noutra aplicação, toque no botão **Partilhar**.
2. Selecione **Obsidian**.
3. Escolha uma Localização.
4. Reveja ou edite o conteúdo capturado.
5. Toque em **Guardar**.

![[ios-share-sheet-extension.png#phone|300]]

### Localizações

As Localizações permitem-lhe decidir para onde o conteúdo partilhado deve ir antes de o guardar.

As Localizações podem capturar para:

- **Nova nota** — Criar uma nova nota num cofre ou pasta.
- **Nota diária** — Anexar ou antepor conteúdo à nota diária de hoje.
- **Nota marcada** — Anexar ou antepor conteúdo a uma nota marcada.
- **Nota** — Escolher uma nota existente no seu cofre.
- **Novo marcador** — Guardar um URL partilhado nos marcadores do Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalizar localizações

Pode criar Localizações para fluxos de trabalho comuns, como guardar artigos numa caixa de entrada, anexar citações à sua nota diária ou adicionar ligações aos marcadores.

Para personalizar Localizações:

1. Abra o Obsidian a partir da Folha de Partilha do iOS.
2. Toque na Localização atual na barra de ferramentas.
3. Toque no botão **+** para criar uma nova Localização, ou selecione uma Localização existente para editar.
4. Escolha o cofre, o comportamento e as definições opcionais.

Dependendo do tipo de `Comportamento`, pode configurar opções como:

- Pasta
- Modelo
- Grupo de marcadores
- Posição de anexar ou antepor
- Se as ligações partilhadas capturam o **Texto Completo** ou apenas o **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Utilizar um modelo ao partilhar

Pode utilizar um modelo ao partilhar conteúdo a partir da Folha de Partilha. Os modelos permitem-lhe formatar conteúdo web capturado com detalhes como o título da página, autor, site de origem e data de publicação.

Para configurar uma Localização com um modelo:

1. Abra o Obsidian a partir da Folha de Partilha do iOS.
2. Toque na Localização atual na barra de ferramentas.
3. Toque no botão **+** para criar uma nova Localização.
4. Introduza um nome para a Localização.
5. Selecione um cofre.
6. Defina o **Comportamento** como **Nova Nota**.
7. Na secção **Opcional**, toque em **Modelo**.
8. Selecione uma nota do seu cofre para utilizar como modelo.
9. Toque em **Guardar** para guardar a Localização.

![[ios-share-sheet-set-template.png#phone|300]]

Quando partilha uma ligação utilizando esta Localização, o Obsidian aplica primeiro o modelo e depois adiciona o conteúdo partilhado.

Marcadores de posição suportados no modelo:

| Marcador de posição | Descrição |
| --- | --- |
| `{{author}}` | Autor do artigo |
| `{{description}}` | Descrição ou resumo do artigo |
| `{{domain}}` | Nome de domínio do site |
| `{{favicon}}` | URL do favicon do site |
| `{{image}}` | URL da imagem principal do artigo |
| `{{published}}` | Data de publicação do artigo, utilizando o formato da data predefinido |
| `{{published: YYYY-MM-DD}}` | Data de publicação utilizando um formato da data personalizado |
| `{{site}}` | Nome do site |
| `{{title}}` | Título do artigo |
| `{{url}}` | URL do artigo |
| `{{wordCount}}` | Número total de palavras no conteúdo extraído |

Também pode utilizar marcadores de posição padrão de data e hora do modelo:

| Marcador de posição | Descrição |
| --- | --- |
| `{{date}}` | Data atual |
| `{{date: YYYY-MM-DD}}` | Data atual utilizando um formato personalizado |
| `{{time}}` | Hora atual |
| `{{time: HH:mm}}` | Hora atual utilizando um formato personalizado |
