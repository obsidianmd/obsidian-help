---
permalink: import/notion
cssclasses:
  - soft-embed
---
O Obsidian permite-lhe migrar facilmente os seus dados do Notion utilizando o [[Importador|plugin Importador]]. Isto converte a sua área de trabalho do Notion em ficheiros Markdown duráveis que pode utilizar offline com o Obsidian e muitas outras aplicações.

O Obsidian oferece duas formas de importar os seus dados do Notion:

1. **Conta Notion (recomendado)** liga-se diretamente à sua área de trabalho e permite preservar Bases de Dados e fórmulas que são convertidas para [[Introdução ao Bases|Bases]]. Requer um token de integração do Notion e uma ligação à internet.
2. **Importação de ficheiros** utiliza os ficheiros de exportação `.zip` do Notion. Não preserva Bases de Dados, mas não requer um token de API nem ligação à internet.

## Personalizar páginas importadas

Ambos os métodos de importação mostram uma pré-visualização antes de a importação começar. Pode editar o modelo gerado ou escolher um modelo Markdown do seu cofre. Definições como a capa e os nomes das propriedades da base de dados atualizam as propriedades geradas mostradas na pré-visualização. Consulte [[Modelos do Importador]].

## Importar da sua conta Notion

### Criar um token de acesso da API do Notion

Para aceder aos seus dados do Notion via API, precisa de um token de acesso. Este passo demora cerca de dois minutos a completar.

O token é uma sequência longa de números e letras que normalmente começa com `ntn_...` e que lhe permitirá transferir os seus dados do Notion.

1. Inicie sessão no painel de [Ligações do Notion](https://app.notion.com/developers/connections).
2. Escolha **Nova ligação**.
	1. Dê um nome à sua ligação, por exemplo "Pessoal". Qualquer nome pode ser utilizado.
	2. Escolha **Token de acesso** como método de autenticação.
	3. Em **Instalável em**, escolha a área de trabalho que pretende exportar.

![[notion-integration.png#interface]]

3. Clique em **Criar ligação**.
4. No separador **Configuração**, o seu token de API está acessível no campo **Token de acesso**.
5. Selecione **Mostrar** e depois **Copiar**.
6. Guarde o token num local seguro, como o seu gestor de palavras-passe.

![[notion-token.png#interface]]

Em seguida, dê à sua ligação acesso às páginas e bases de dados do Notion que pretende importar.

1. Vá ao separador **Acesso ao conteúdo** da ligação que acabou de criar.
2. Adicione as páginas e bases de dados que pretende importar.

![[notion-content.png#interface]]

Agora pode converter os seus dados utilizando o Importador do Obsidian.

### Importar os seus dados do Notion via API

Vai precisar do plugin oficial [[Importador]] do Obsidian, que pode [instalar aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra as **[[Definições]]**.
2. Vá a **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador nas Definições ou utilizando a [[Paleta de comando|paleta de comandos]].
5. Em **Formato de ficheiro** selecione **Notion (API)**
6. Em **Token de API**, clique em **Associar...** para adicionar um novo segredo. Para o **ID**, dê-lhe um nome como `notion`, e para o **Segredo** cole o seu **Token de acesso** do Notion.
7. Clique em **Carregar** para escolher as bases de dados e páginas que pretende importar.
8. Reveja e edite as opções de importação.
9. Selecione **Importar** para rever o modelo gerado e pré-visualizar exemplos das suas páginas.
10. Selecione **Importar** novamente e aguarde até que a importação termine.

### Limitações

> [!info] A importação via API é nova
> O importador via API do Notion é novo. Devido à complexidade das áreas de trabalho do Notion, alguns casos específicos podem não ter sido considerados. Se encontrar problemas com a conversão, [submeta um relatório de erro](https://github.com/obsidianmd/obsidian-importer/issues) para que possamos melhorá-lo.

Devido aos limites de taxa da API do Notion, a importação de áreas de trabalho grandes pode demorar um tempo considerável. Por favor, seja paciente.

Devido a limitações na API do Notion, alguns dados não estão disponíveis ou não podem ser convertidos:

- As vistas de base de dados que não sejam quadros não são importadas, e os quadros não mantêm os seus filtros, ordenações ou subgrupos.
- Num quadro agrupado por uma propriedade de seleção múltipla, pessoa ou relação, um cartão com vários valores é colocado numa única coluna para essa combinação de valores.
- [Fontes de dados ligadas](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) não são importadas: *"A API do Notion não suporta atualmente fontes de dados ligadas. Ao partilhar uma base de dados com a sua integração, certifique-se de que contém a fonte de dados original!"*
- Funções de `People`: `name()` e `email()`
- Funções de `Text`: `style()` e `unstyle()`

Adicionalmente, o Importador fará as seguintes alterações:

- Páginas sem páginas filhas ou bases de dados serão importadas como `[nome do ficheiro].md` em vez de `[nome do ficheiro]/[nome do ficheiro].md`.
- As bases de dados são sempre representadas como pastas com o nome `[nome da base de dados]` com um ficheiro `[nome da base de dados].base` no interior. A base tem uma vista de tabela com todas as propriedades e, no Obsidian 1.14 e posteriores, uma [[Vista Kanban|vista Kanban]] para cada quadro do Notion, agrupada pela mesma propriedade.

## Importar ficheiros do Notion (.zip)

A importação de ficheiros é uma forma alternativa de importar os seus dados do Notion. Este método não preserva Bases de Dados, mas não requer um token de API nem ligação à internet.

### Exportar os seus dados do Notion

Para preparar os seus dados para importação, terá de exportar toda a sua área de trabalho utilizando o formato de exportação HTML do Notion. Recomendamos que não utilize a exportação Markdown do Notion, pois omite dados importantes. Deve ter acesso de administrador à área de trabalho do Notion para exportar todo o conteúdo.

1. Vá a **Definições** no topo da barra lateral do Notion.
2. Em **Área de trabalho** selecione **Geral**.
3. Localize e selecione **Exportar todo o conteúdo da área de trabalho**.
4. Em **Formato de exportação** selecione **HTML**.
5. Escolha **Incluir tudo**.
6. Ative **Criar pastas para subpáginas**.
7. Receberá um ficheiro `.zip` por e-mail ou diretamente no navegador.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importar o seu ficheiro .zip do Notion

Vai precisar do plugin oficial [[Importador]] do Obsidian, que pode [instalar aqui](obsidian://show-plugin?id=obsidian-importer).

1. Abra as **[[Definições]]**.
2. Vá a **Plugins da comunidade** e [instale o Importador](obsidian://show-plugin?id=obsidian-importer).
3. Ative o plugin Importador.
4. Abra o Importador nas Definições ou utilizando a [[Paleta de comando|paleta de comandos]].
5. Em **Formato de ficheiro** selecione **Notion (.zip)**
6. Escolha o ficheiro `.zip` com os ficheiros do Notion que pretende importar. *Recomenda-se importar todo o seu Notion de uma vez para que as ligações internas possam ser reconciliadas corretamente.*
7. _Opcionalmente_, selecione uma pasta para a importação. As suas páginas e bases de dados do Notion serão aninhadas dentro desta pasta.
8. Ative **Guardar páginas pai em subpastas** para manter a estrutura do Notion. *Note que no Notion pode escrever conteúdo em Pastas; isto não é possível no Obsidian e estas páginas serão adicionadas como uma subpágina dentro da pasta.*
9. Selecione **Importar** para rever o modelo gerado e pré-visualizar exemplos das suas páginas.
10. Selecione **Importar** novamente e aguarde até que a importação termine.

### Resolução de problemas

Se encontrar problemas ao importar do Notion:

- Certifique-se de que utiliza **HTML** como formato de exportação no Notion, **não Markdown**.
- Se o Obsidian parecer bloquear durante a importação, desative os plugins da comunidade e tente novamente.

Encontrou outro problema? Pesquise no [repositório do Importador](https://github.com/obsidianmd/obsidian-importer/issues) para ver se outros experienciaram o mesmo.

#### Importar áreas de trabalho grandes

Se estiver a importar uma área de trabalho com vários gigabytes de dados, a exportação do Notion pode conter ficheiros `.zip` aninhados. Neste caso, poderá ver uma mensagem de erro de importação semelhante a esta:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Se vir este erro, pode descompactar o ficheiro do Notion e depois importar os ficheiros `Export-{id}-Part-1.zip` aninhados.

## Modelos

Utilize [[Modelos do Importador|Modelos do Importador]] para configurar totalmente como os seus dados do Notion são importados.

![[Modelos do Importador#Variáveis]]
