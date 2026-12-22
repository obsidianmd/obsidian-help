---
permalink: share-sheet
description: Capture conteúdo de páginas da web e outros aplicativos para o seu cofre do Obsidian usando a Folha de Compartilhamento.
---
A Folha de Compartilhamento do Obsidian permite capturar conteúdo de páginas web. Também funciona com aplicativos como YouTube e outras redes sociais.

## iOS

> [!note]
> - A Folha de Compartilhamento nativa está disponível no iOS e iPadOS 18 e superior.
> - Os recursos da Folha de Compartilhamento descritos nesta seção requerem o Obsidian 1.13.0 ou posterior.

Use a Folha de Compartilhamento para enviar rapidamente conteúdo de outro aplicativo para o Obsidian:

1. Em outro aplicativo, toque no botão **Compartilhar**.
2. Selecione **Obsidian**.
3. Escolha um Local.
4. Revise ou edite o conteúdo capturado.
5. Toque em **Salvar**.

![[ios-share-sheet-extension.png#phone|300]]

### Locais

Os Locais permitem que você decida para onde o conteúdo compartilhado deve ir antes de salvá-lo.

Os Locais podem capturar para:

- **Nova nota** — Criar uma nova nota em um cofre ou pasta.
- **Nota diária** — Anexar ou preceder conteúdo à nota diária de hoje.
- **Nota favoritada** — Anexar ou preceder conteúdo a uma nota favoritada.
- **Nota** — Escolher uma nota existente no seu cofre.
- **Novo favorito** — Salvar uma URL compartilhada nos favoritos do Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalizando locais

Você pode criar Locais para fluxos de trabalho comuns, como salvar artigos em uma caixa de entrada, anexar citações à sua nota diária ou adicionar links aos favoritos.

Para personalizar Locais:

1. Abra o Obsidian a partir da Folha de Compartilhamento do iOS.
2. Toque no Local atual na barra de ferramentas.
3. Toque no botão **+** para criar um novo Local, ou selecione um Local existente para editar.
4. Escolha o cofre, comportamento e configurações opcionais.

Dependendo do tipo de `Comportamento`, você pode configurar opções como:

- Pasta
- Modelo
- Grupo de favoritos
- Posição de anexar ou preceder
- Se os links compartilhados capturam o **Texto completo** ou apenas a **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Usando um modelo ao compartilhar

Você pode usar um modelo ao compartilhar conteúdo pela Folha de Compartilhamento. Os modelos permitem formatar o conteúdo web capturado com detalhes como o título da página, autor, site de origem e data de publicação.

Para configurar um Local com um modelo:

1. Abra o Obsidian a partir da Folha de Compartilhamento do iOS.
2. Toque no Local atual na barra de ferramentas.
3. Toque no botão **+** para criar um novo Local.
4. Digite um nome para o Local.
5. Selecione um cofre.
6. Defina o **Comportamento** como **Nova Nota**.
7. Na seção **Opcional**, toque em **Modelo**.
8. Selecione uma nota do seu cofre para usar como modelo.
9. Toque em **Salvar** para salvar o Local.

![[ios-share-sheet-set-template.png#phone|300]]

Quando você compartilha um link usando este Local, o Obsidian aplica o modelo primeiro e depois adiciona o conteúdo compartilhado.

Espaços reservados de modelo suportados:

| Espaço reservado | Descrição |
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

Você também pode usar espaços reservados padrão de modelo para data e hora:

| Espaço reservado | Descrição |
| --- | --- |
| `{{date}}` | Data atual |
| `{{date: YYYY-MM-DD}}` | Data atual usando um formato personalizado |
| `{{time}}` | Hora atual |
| `{{time: HH:mm}}` | Hora atual usando um formato personalizado |
