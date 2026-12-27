---
permalink: import/notion
cssclasses:
  - soft-embed
---
O Obsidian permite que você migre facilmente seus dados do Notion usando o [[Importador|plugin Importador]]. Isso converte seu espaço de trabalho do Notion em arquivos Markdown duráveis que você pode usar offline com o Obsidian e muitos outros aplicativos.

O Obsidian oferece duas maneiras de importar seus dados do Notion:

1. **Conta do Notion (recomendado)** conecta-se diretamente ao seu espaço de trabalho e permite preservar bancos de dados e fórmulas que são convertidos para [[Introdução ao Bases|Bases]]. Requer um token de integração do Notion e uma conexão com a internet.
2. **Importação de arquivo** usa os arquivos de exportação `.zip` do Notion. Não preserva bancos de dados, mas não requer um token de API nem conexão com a internet.

## Personalizar páginas importadas

Ambos os métodos de importação mostram uma pré-visualização antes da importação começar. Você pode editar o modelo gerado ou escolher um modelo Markdown do seu cofre. Configurações como a capa e os nomes das propriedades do banco de dados atualizam as propriedades geradas mostradas na pré-visualização. Veja [[Modelos do importador]].

## Importar da sua conta do Notion

### Criar um token de acesso da API do Notion

Para acessar seus dados do Notion via API, você precisa de um token de acesso. Esta etapa leva cerca de dois minutos para ser concluída.

O token é uma longa sequência de números e letras que geralmente começa com `ntn_...` que permitirá que você baixe seus dados do Notion.

1. Entre no seu painel de [Conexões do Notion](https://app.notion.com/developers/connections).
2. Escolha **Nova conexão**.
	1. Dê um nome à sua conexão, por exemplo, "Pessoal". Qualquer nome pode ser usado.
	2. Escolha **Token de acesso** como método de autenticação.
	3. Escolha o espaço de trabalho que você deseja exportar no campo **Instalável em**.

![[notion-integration.png#interface]]

3. Clique em **Criar conexão**.
4. Na aba **Configuração**, seu token de API está acessível no campo **Token de acesso**.
5. Selecione **Mostrar** e depois **Copiar**.
6. Salve o token em um local seguro, como seu gerenciador de senhas.

![[notion-token.png#interface]]

Em seguida, dê à sua conexão acesso às páginas e aos bancos de dados do Notion que você deseja importar.

1. Vá para a aba **Acesso ao conteúdo** da conexão que você acabou de criar.
2. Adicione as páginas e os bancos de dados que você deseja importar.

![[notion-content.png#interface]]

Agora você pode converter seus dados usando o Importador do Obsidian.

### Importar seus dados do Notion via API

Você precisará do plugin oficial [[Importador]] do Obsidian, que você pode [instalar aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra **[[Configurações]]**.
2. Vá para **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador em Configurações ou usando a [[Paleta de comandos]].
5. Em **Formato de arquivo** selecione **Notion (API)**
6. Em **Token de API**, clique em **Vincular...** para adicionar um novo segredo. Para o **ID**, dê um nome como `notion`, e para o **Segredo** cole seu **Token de acesso** do Notion.
7. Clique em **Carregar** para escolher os bancos de dados e as páginas que você deseja importar.
8. Revise e edite as opções de importação.
9. Selecione **Importar** para revisar o modelo gerado e pré-visualizar exemplos das suas páginas.
10. Selecione **Importar** novamente e aguarde até que a importação seja concluída.

### Limitações

> [!info] A importação via API é nova
> O importador via API do Notion é novo. Devido à complexidade dos espaços de trabalho do Notion, alguns casos extremos podem não ter sido considerados. Se você encontrar problemas com a conversão, [envie um relatório de bug](https://github.com/obsidianmd/obsidian-importer/issues) para que possamos melhorá-lo.

Devido aos limites de taxa da API do Notion, a importação de espaços de trabalho grandes pode levar um tempo considerável. Por favor, tenha paciência.

Devido a limitações na API do Notion, alguns dados não estão disponíveis ou não podem ser convertidos:

- Visualizações de bancos de dados que não sejam quadros não são importadas, e os quadros não mantêm seus filtros, ordenações ou subgrupos.
- Em um quadro agrupado por uma propriedade de seleção múltipla, pessoa ou relação, um cartão com vários valores vai para uma única coluna para aquela combinação de valores.
- [Fontes de dados vinculadas](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) não são importadas: *"A API do Notion atualmente não suporta fontes de dados vinculadas. Ao compartilhar um banco de dados com sua integração, certifique-se de que ele contém a fonte de dados original!"*
- Funções de `People`: `name()` e `email()`
- Funções de `Text`: `style()` e `unstyle()`

Além disso, o Importador fará as seguintes alterações:

- Páginas sem subpáginas ou bancos de dados serão importadas como `[nome do arquivo].md` em vez de `[nome do arquivo]/[nome do arquivo].md`.
- Bancos de dados são sempre representados como pastas nomeadas `[nome do banco de dados]` com um arquivo `[nome do banco de dados].base` dentro. A base possui uma visualização de tabela com todas as propriedades e, no Obsidian 1.14 e posterior, uma [[Visualização Kanban]] para cada quadro do Notion, agrupada pela mesma propriedade.

## Importar arquivos do Notion (.zip)

A importação de arquivo é uma forma alternativa de importar seus dados do Notion. Este método não preserva bancos de dados, mas não requer um token de API nem conexão com a internet.

### Exportar seus dados do Notion

Para preparar seus dados para importação, você precisará exportar todo o seu espaço de trabalho usando o formato de exportação HTML do Notion. Recomendamos que você não use a exportação Markdown do Notion, pois ela omite dados importantes. Você deve ter acesso de administrador ao espaço de trabalho do Notion para exportar todo o conteúdo do espaço de trabalho.

1. Vá para **Configurações** no topo da barra lateral do Notion.
2. Em **Espaço de trabalho** selecione **Geral**.
3. Localize e selecione **Exportar todo o conteúdo do espaço de trabalho**.
4. Em **Formato de exportação** selecione **HTML**.
5. Escolha **Incluir tudo**.
6. Ative **Criar pastas para subpáginas**.
7. Você receberá um arquivo `.zip` por e-mail ou diretamente no navegador.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importar seu arquivo .zip do Notion

Você precisará do plugin oficial [[Importador]] do Obsidian, que você pode [instalar aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra **[[Configurações]]**.
2. Vá para **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador em Configurações ou usando a [[Paleta de comandos]].
5. Em **Formato de arquivo** selecione **Notion (.zip)**
6. Escolha o arquivo `.zip` com os arquivos do Notion que você deseja importar. *É recomendado importar todo o seu Notion de uma vez para que os links internos possam ser reconciliados corretamente.*
7. _Opcionalmente_, selecione uma pasta para a importação. Suas páginas e seus bancos de dados do Notion serão aninhados dentro desta pasta.
8. Ative **Salvar páginas pai em subpastas** para manter a estrutura do Notion. *Observe que no Notion você pode escrever conteúdo em pastas. Isso não é possível no Obsidian e essas páginas serão adicionadas como subpáginas dentro da pasta.*
9. Selecione **Importar** para revisar o modelo gerado e pré-visualizar exemplos das suas páginas.
10. Selecione **Importar** novamente e aguarde até que a importação seja concluída.

### Solução de problemas

Se você encontrar problemas ao importar do Notion:

- Certifique-se de usar **HTML** como formato de exportação no Notion, **não Markdown**.
- Se o Obsidian parecer travar durante a importação, desative os plugins da comunidade e tente novamente.

Encontrou algo diferente? Pesquise no [repositório do Importador](https://github.com/obsidianmd/obsidian-importer/issues) para ver se outros já experimentaram o mesmo problema.

#### Importando espaços de trabalho grandes

Se você está importando um espaço de trabalho com vários gigabytes de dados, a exportação do Notion pode conter arquivos `.zip` aninhados. Neste caso, você pode ver uma mensagem de erro de importação parecida com esta:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Se você vir este erro, pode descompactar o arquivo do Notion e então importar os arquivos `Export-{id}-Part-1.zip` aninhados.

## Modelos

Use [[Modelos do importador|Modelos do importador]] para configurar completamente como seus dados do Notion são importados.

![[Modelos do importador#Variáveis]]
