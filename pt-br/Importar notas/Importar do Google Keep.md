---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
O Obsidian permite que você migre facilmente suas notas do Google Keep usando o [[Importador|plugin Importador]]. Isso converterá seus dados do Google Keep em arquivos Markdown duráveis, que você pode usar com o Obsidian e muitos outros aplicativos.

## Exporte seus dados do Google Keep

1. Acesse o [Google Takeout](https://takeout.google.com/settings/takeout) e entre na sua conta do Google.
2. Clique em **Desselecionar tudo** no canto superior direito.
3. Role para baixo e selecione **Keep** na lista.
4. Role até o final da página e clique em **Próximo passo**.
5. Na próxima tela, clique no botão **Criar exportação**.
6. Baixe o arquivo `.zip` assim que estiver disponível.

## Importe seus dados do Google Keep para o Obsidian

Você precisará do plugin oficial [[Importador]] do Obsidian, que pode ser [instalado aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra as **[[Configurações]]**.
2. Vá para **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador nas Configurações ou usando a [[Paleta de comandos]].
5. Em **Formato do arquivo** escolha **Google Keep (.zip).**
6. Selecione o local do seu arquivo `.zip`.
7. Selecione **Importar** para revisar o modelo gerado e visualizar exemplos das suas notas.
8. Selecione **Importar** novamente e aguarde até que a importação seja concluída.

## Limitações

- Todas as listas de verificação serão importadas como itens de nível superior porque o Google Keep não exporta informações de indentação.
- Lembretes e atribuições de usuários nas notas não serão importados porque esses recursos não são suportados pelo Obsidian.


## Modelos

Use os [[Modelos do importador|Modelos do importador]] para configurar por completo como seus dados do Google Keep são importados.

![[Modelos do importador#Variáveis]]

Além disso, o Google Keep fornece variáveis para o texto original, listas, etiquetas, anexos, cores, dados de compartilhamento, tarefas, anotações e estado da nota.

| Variável          | Descrição                                          |
| ----------------- | -------------------------------------------------- |
| `{{isArchived}}`  | Indica se a nota está arquivada.                    |
| `{{isPinned}}`    | Indica se a nota está fixada.                       |
| `{{isTrashed}}`   | Indica se a nota está na lixeira.                   |
| `{{color}}`       | Nome da cor no Google Keep.                        |
| `{{labels}}`      | Array de registros de etiquetas.                   |
| `{{sharees}}`     | Array de pessoas com quem a nota foi compartilhada. |
| `{{annotations}}` | Array de registros de anotações de links.          |

O título original do Google Keep está disponível como `{{source.title}}`. A variável compartilhada `{{title}}` contém o título da nota importada.
