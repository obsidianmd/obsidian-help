---
permalink: import/roam
cssclasses:
  - soft-embed
---
O Obsidian permite que você migre facilmente suas notas do Roam Research usando o [[Importador|plugin Importador]]. Isso converte seus dados do Roam em arquivos Markdown duráveis, que você pode usar com o Obsidian e muitos outros aplicativos.

## Exporte seus dados do Roam Research

1. No Roam Research, clique em **Mais ações** ( `•••` ) no canto superior direito e selecione **Exportar tudo**.
   
   ![[Roam-exporting.png#interface]]
2. Em **Formato de exportação**, selecione "JSON" e depois selecione **Exportar tudo** para baixar um arquivo com suas notas.

## Importe seus dados do Roam Research para o Obsidian

Você precisará do plugin oficial [[Importador]] do Obsidian, que você pode [instalar aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra as **[[Configurações]]**.
2. Vá para **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador nas Configurações ou usando a [[Paleta de comandos]].
5. Em **Formato do arquivo**, escolha **Roam Research (.json).**
6. Selecione o local do seu arquivo `.json`.
7. Em **Pasta de saída**, escolha onde seus arquivos devem ser importados.
8. Se você também deseja importar anexos, ative **Baixar todos os anexos**.
9. Selecione **Importar** para revisar o modelo gerado e visualizar exemplos das suas páginas.
10. Selecione **Importar** novamente e aguarde até que a importação seja concluída.

![[Roam-Importer-importing.png]]

## Modelos

Use os [[Modelos do importador|modelos do importador]] para configurar completamente como seus dados do Roam Research são importados.

![[Modelos do importador#Variáveis]]
