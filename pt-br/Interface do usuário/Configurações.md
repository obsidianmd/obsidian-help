---
permalink: settings
publish: true
mobile: true
description: Aprenda como personalizar o Obsidian através da interface de Configurações.
---
As Configurações permitem que você personalize sua experiência com o Obsidian. Configure opções gerais, preferências do editor, aparência, atalhos de teclado e gerencie tanto plugins nativos quanto da comunidade.

## Abrir Configurações

### Desktop

Na [[Barra lateral#Abrir barras laterais escondidas|barra lateral]], selecione **[[Configurações]]** ![[lucide-cog.svg#icon]]. Você também pode abrir as Configurações com a [[Paleta de comandos]].

### Dispositivo móvel

Na barra lateral, selecione **[[Configurações]]** ![[lucide-cog.svg#icon]]. As Configurações abrem em um painel sobre o app.

## Organização das configurações

As configurações são organizadas nas seguintes categorias:

- **Configurações** — Configurações principais do aplicativo, incluindo [[#Geral]], [[#Editor]], [[#Arquivos & Links]], [[#Aparência]], [[#Interface]] e [[#Atalhos de teclado]].
- **[[Plugins nativos]]** — Plugins integrados que vêm com o Obsidian.
- **[[Plugins da comunidade]]** — Plugins de terceiros instalados pela comunidade.

## Geral

A página Geral contém informações de versão, configurações de atualização, preferências de idioma e gerenciamento de conta.

### Versão e atualizações

Veja sua versão atual do Obsidian e a versão do instalador no topo da página. Selecione **Verificar atualizações** para verificar manualmente novas versões, ou selecione **[Ler o changelog](<https://obsidian.md/changelog/>)** para ver as notas de lançamento.

**Atualizar automaticamente**

Quando ativado, o Obsidian verifica automaticamente novas versões e notifica você quando atualizações estão disponíveis.

**Receber versões de acesso antecipado**

Atualizar automaticamente para as últimas [[Versões de acesso antecipado]]. Essas versões incluem novos recursos, mas podem ser menos estáveis.

> [!info]+ Licença Catalyst necessária
> Esta opção está disponível apenas para usuários com uma [[Licença Catalyst]].

### Idioma

Selecione seu idioma preferido para a interface do Obsidian. Selecione **[[Traduções|Saiba como adicionar um novo idioma ao Obsidian]]** para contribuir com uma tradução.

### Ajuda

Selecione **[[Início|Abrir]]** para acessar recursos de ajuda, incluindo documentação, fóruns da comunidade e guias de solução de problemas.

### Conta

Gerencie sua conta e licenças do Obsidian.

**Sua conta**

Veja as informações da sua conta, incluindo nome de usuário e e-mail. Selecione **[Administrar](https://obsidian.md/account)** para acessar as configurações da conta, ou selecione **Sair** para desconectar no aplicativo.

**Licença Catalyst**

Veja o status da sua licença Catalyst. Se você tem uma [[Licença Catalyst]] ativa, seu nível de licença aparece aqui.

**Licença comercial**

Se você apoia o [Obsidian para trabalho](<https://obsidian.md/blog/free-for-work/>), selecione **Ativar** para inserir uma chave de licença comercial, ou selecione **[Comprar](https://obsidian.md/account/commercial)** para adquirir uma licença. Selecione **[[Licença comercial|Saiba mais]]** para informações sobre Licenças Comerciais.

### Formatos

Escolha como datas e horários aparecem em todo o app, como nas [[Propriedades|propriedades]] de data.

- **Formato da data** — Como as datas são exibidas. Por padrão, as datas seguem a região do seu sistema.
- **Primeiro dia da semana** — O dia em que as semanas começam nos calendários. Apenas desktop, pois o celular usa o seletor de data do sistema.
- **Formato de 24 horas** — Mostra horários como `14:00` em vez de `2:00 PM`.
- **Algarismos** — Os dígitos usados em nomes de notas diárias, modelos e outras datas formatadas. Esta configuração aparece quando seu idioma tem seus próprios dígitos, como árabe ou bengali.

### Avançado

#### Notifique se a inicialização demorar mais do que o esperado

Quando ativado, o Obsidian exibe uma notificação se a inicialização estiver incomumente lenta. A notificação inclui informações de diagnóstico sobre o que está causando o atraso. Selecione o ícone de cronômetro ![[lucide-timer.svg#icon]] ao lado desta configuração para [[Ajuda e suporte#Verificar o tempo de inicialização|verificar seu tempo de inicialização]].

#### Aceleração de Hardware

Ativa a Aceleração de Hardware, que usa sua GPU para deixar o Obsidian mais fluido. Desativar esse recurso pode prejudicar bastante o desempenho do app, mas pode resolver alguns problemas raros.

## Editor

A página do Editor contém configurações sobre como você visualiza e edita notas.

### Sempre focar em novas abas

Ao abrir um link em uma nova aba, mudar para ela imediatamente.

### Visualização padrão para novas abas

A visualização padrão na qual uma nova aba de arquivo Markdown é aberta. As opções incluem:

- **Leitura** — Mostra a nota sem a sintaxe Markdown. Veja [[Visualizações e modo de edição#Modo de visualização|Modo de visualização]].
- **Edição** — Formata o Markdown enquanto você digita. Veja [[Visualizações e modo de edição#Visualização ao vivo|Visualização ao vivo]].
- **Código-fonte** — Mostra toda a sintaxe Markdown. Veja [[Visualizações e modo de edição#Modo de origem|Modo de origem]].

### Mostrar modo de edição na barra de status

Mostra o alternador de modo de edição na [[Barra de status|barra de status]].

### Exibição

#### Título embutido

Exibe o nome do arquivo como um título editável junto ao conteúdo do arquivo. O título embutido age como um cabeçalho dentro do Obsidian, mas não adiciona um cabeçalho à sua nota.

#### Comprimento de linha legível

Limita o comprimento máximo das linhas. Cabe menos conteúdo na tela, mas blocos longos de texto ficam mais legíveis.

#### Quebra de linha estrita

As especificações do Markdown ignoram [[Sintaxe de formatação básica#Quebras de linha|Quebras de linha]] únicas no modo de leitura. Desative isto para tornar quebras de linha únicas visíveis.

#### Propriedades nos documentos

Escolha como as [[Propriedades|propriedades]] são exibidas no topo das notas. Selecione **Código-fonte** para mostrar as propriedades como YAML bruto.

#### Recolher títulos

[[Dobramento|Recolha]] todo o conteúdo sob um cabeçalho selecionando o ícone de recolher ao lado dele.

### Recolher indentação

[[Dobramento|Recolha]] parte de uma indentação, como listas, selecionando o ícone de recolher.

#### Número das linhas

Mostra os números das linhas.

#### Guias de recuo

Mostrar linhas de relacionamento verticais entre marcadores para orientação visual.

#### Direita para esquerda (RTL)

Define da direita para a esquerda como a direção padrão do texto das notas.

#### Fechar parênteses automaticamente

Cria parênteses e aspas em pares.

#### Fechar sintaxe Markdown automaticamente

Cria símbolos em pares automaticamente para negrito, itálico, código e outros.

#### Listas com indentação inteligente

Cuida da indentação e marcadores de lista para você.

#### Indentar usando tabulações

Use tabulações para recuar pressionando a tecla Tab. Desative isto para recuar usando 4 espaços.

#### Converter HTML colado para Markdown

Converte automaticamente HTML para Markdown ao colar e arrastar e soltar de páginas web.

Use `Ctrl/Cmd+Shift+V` para colar HTML sem converter.

### Funcionamento

#### Verificação ortográfica

Ativa a verificação ortográfica. Selecione o ícone de engrenagem para remover itens salvos do dicionário personalizado.

#### Idiomas para verificação ortográfica

**Windows e Linux:**

Escolha os idiomas para o corretor ortográfico usar. Selecione o ícone de mais (+) para adicionar idiomas. Para remover um idioma, selecione o X ao lado dele.

**macOS:**

O corretor ortográfico nativo detecta automaticamente o idioma usado pelo SO.

#### Largura visual da indentação

O número de espaços ao qual uma tabulação é equivalente.

### Avançado

#### Atalhos de teclado Vim

Permite utilizar atalhos Vim no editor.

## Arquivos & Links

A página Arquivos & Links contém configurações para gerenciamento de arquivos, links e comportamento do cofre.

### Local padrão para novas notas

Determine onde novas notas serão criadas. As opções incluem:

- **Pasta do cofre** — As notas são criadas na raiz do seu cofre.
- **Na mesma pasta que o arquivo atual** — As notas são criadas na mesma pasta da nota atualmente ativa.
- **Na pasta especificada abaixo** — As notas são criadas em uma pasta específica que você escolher.

Esta configuração não se aplica quando um [[Links internos|link interno]] inclui um caminho de pasta. Por exemplo, criar `[[Projetos/Três leis do movimento]]` cria a nota na pasta `Projetos` relativa à raiz do cofre.

### Modelo padrão para novas notas

Escolha uma nota cujo conteúdo é adicionado a cada nota em branco que você criar, como a partir de **Nova nota**, o Explorador de arquivos, Canvas ou um link para uma nota que ainda não existe. [[Notas diárias]] e [[Criador de nota única|notas únicas]] usam seus próprios modelos.

### Local padrão para novos anexos

Onde novos [[Anexos|anexos]] adicionados são colocados. As opções incluem:

- **Pasta do cofre** — Os anexos são colocados na raiz do seu cofre.
- **Na pasta especificada abaixo** — Os anexos são colocados em uma pasta específica que você escolher.
- **Na mesma pasta que o arquivo atual** — Os anexos são colocados na mesma pasta da nota atualmente ativa.
- **Numa subpasta dentro da pasta em uso** — Os anexos são colocados em uma subpasta dentro da pasta da nota atual.

### Links

#### Formato para links novos

Qual formato de link inserir ao gerar [[Links internos|links internos]] automaticamente. As opções incluem:

- **Menor caminho possível** — Usa o menor caminho único para o arquivo vinculado.
- **Caminho relativo ao arquivo** — Usa um caminho relativo ao arquivo atual.
- **Caminho absoluto no cofre** — Usa o caminho completo a partir da raiz do cofre.

#### Atualizar links internos automaticamente

Quando ativado, o Obsidian atualiza automaticamente os links internos quando você renomeia um arquivo. Desative isto para ser solicitado a atualizar links após renomear.

#### Usar Wikilinks

Gerar automaticamente Wikilinks para `[[links]]` e `![[imagens]]` em vez de links e imagens Markdown. Desative esta opção para gerar links Markdown.

#### Mostrar todos os tipos de arquivos

Mostra arquivos de qualquer extensão, mesmo quando o Obsidian não consegue abri-los nativamente, para que você possa criar links para eles e vê-los no Explorador de arquivos e na Navegação rápida.

### Lixeira

#### Confirmar exclusão de arquivo

Perguntar antes de excluir um arquivo.

#### Arquivos excluídos

O que acontece com um arquivo depois que você o exclui. As opções incluem:

- **Mover para a lixeira do sistema** — Os arquivos são movidos para a lixeira do seu sistema operacional.
- **Mover para a lixeira do Obsidian** — Os arquivos são movidos para a pasta `.trash` no seu cofre.
- **Excluir permanentemente** — Os arquivos são excluídos permanentemente e não podem ser recuperados.

### Avançado

#### Arquivos ignorados

Os arquivos ignorados serão ocultados na [[Pesquisa]], [[Visão de grafo]] e em Menções não vinculadas ([[Links inversos]] e [[Links de saída]]), e ficarão menos visíveis no [[Alternador rápido]] e nas sugestões de links. Selecione **Administrar** para configurar arquivos ignorados.

#### Sobrescrever pasta de configuração

Use uma [[Pasta de configuração|pasta de configuração]] diferente da padrão. Deve começar com um ponto.

#### Permitir callbacks de URI

Habilita o uso de x-callback-url através de x-success ou x-error ao lidar com [[Obsidian URI|URIs do Obsidian]].

#### Reconstruir cache do cofre

Reconstrói o [[Como o Obsidian armazena dados#Cache de metadados|cache de metadados]] do cofre. Reconstruir o cache pode levar de alguns segundos a alguns minutos, dependendo do tamanho do cofre. Selecione **Reconstruir** para iniciar o processo.

## Aparência

A página Aparência contém configurações para personalizar a aparência do Obsidian.

### Esquema de cores base

Escolha o esquema de cores padrão do Obsidian. As opções incluem:

- **Adaptar ao sistema** — Corresponde ao modo claro ou escuro do seu sistema operacional.
- **Claro** — Usa o modo claro.
- **Escuro** — Usa o modo escuro.

### Cor de destaque

Escolha a cor de destaque usada em todo o app. Selecione o seletor de cores ou o ícone de redefinir para personalizar.

### Temas

Gerencie os [[Temas|temas]] instalados e navegue pelos temas da comunidade. Selecione **Administrar** para visualizar e instalar temas. O menu suspenso mostra seu tema atualmente ativo. O ícone de pasta ![[lucide-folder-open.svg#icon]] abre a pasta de temas na sua [[Pasta de configuração|pasta de configuração]].

### Temas da comunidade atuais

Exibe o número de temas da comunidade que você tem instalados.

### Fonte

#### Fonte da interface

Definir fonte básica para todo o Obsidian. Selecione **Administrar** para escolher uma fonte personalizada ou inserir um nome de fonte.

#### Fonte do texto

Definir fonte para os modos de edição e leitura. Selecione **Administrar** para escolher uma fonte personalizada ou inserir um nome de fonte.

#### Fonte monoespaçada

Definir fonte para lugares como blocos de código e frontmatter. Selecione **Administrar** para escolher uma fonte personalizada ou inserir um nome de fonte.

#### Tamanho da fonte

Tamanho da fonte em pixels que afeta os modos de edição e leitura. Selecione **−** ou **+** para alterá-lo.

O tamanho da fonte é salvo separadamente em cada dispositivo e não é sincronizado através do [[Introdução ao Obsidian Sync|Obsidian Sync]]. No celular, o texto e os elementos da interface também se ajustam ao tamanho de texto preferido do sistema, incluindo tamanhos de acessibilidade.

#### Ajuste rápido do tamanho da fonte

Ajuste o tamanho da fonte usando `Ctrl+Scroll` (Windows/Linux) ou `Cmd+Scroll` (macOS), ou usando o gesto de pinça no trackpad. Você também pode usar **Aumentar o tamanho da fonte** e **Diminuir o tamanho da fonte** na [[Paleta de comandos]], ou atribuir [[Teclas de atalho|atalhos de teclado]] a esses comandos.

### Avançado

#### Ícone customizado

Define um ícone customizado para o app. Selecione **Escolher** para selecionar um arquivo de ícone (`.icns`, `.ico`, `.png` ou `.svg`). Saiba mais sobre [[Aparência#Ícone customizado|ícones customizados do app]].

#### Janela translúcida

Ativa o efeito translúcido para realçar a percepção de profundidade. Funciona melhor no modo escuro. Não suportado no Linux.

> [!info]+ Apenas macOS
> Este recurso foi projetado principalmente para macOS. Saiba mais sobre [[Aparência#Translucidez|translucidez]].

### Fragmentos CSS

Gerencie e visualize [[Trechos CSS|fragmentos CSS]] armazenados no seu cofre. Os fragmentos CSS são armazenados em `/vault/.obsidian/snippets/`. Selecione o ícone de atualizar para recarregar os fragmentos, ou o ícone de pasta ![[lucide-folder-open.svg#icon]] para abrir a pasta de fragmentos.

## Interface

A página Interface contém configurações para as partes do app ao redor das suas notas.

### Mostrar a barra de título da aba

Exibe o cabeçalho no topo de cada aba.

### Mostrar a faixa de opções

Exibir barra de ferramentas vertical na lateral da janela. Novos cofres ocultam a faixa de opções. Saiba mais sobre a [[Faixa de opções|faixa de opções]].

### Configuração da faixa de opções

Configura quais comandos devem aparecer na faixa de opções. No desktop, esta configuração aparece quando **Mostrar a faixa de opções** está ativada. No celular, aparece em tablets e em telefones com **Interface nativa** desativada.

> [!info]+ Configuração da faixa de opções no celular
> No celular, a personalização da faixa de opções funciona de forma diferente. Veja [[Faixa de opções#Celular|Personalização da faixa de opções no celular]] para detalhes.

### Celular

#### Interface nativa

Use os botões, menus e diálogos nativos do seu sistema. Ativada por padrão em telefones com iOS 26 ou Android 12 e posterior. Saiba mais sobre a [[Aplicativo móvel#Interface nativa|interface nativa]].

#### Tela cheia

Ocultar automaticamente elementos da interface durante a leitura. Apenas telefones.

#### Navegação flutuante

Os botões de navegação flutuam sobre o conteúdo em vez de ficarem ancorados. Com a interface nativa, eles sempre flutuam, então esta configuração fica oculta.

#### Navegação

Escolha os botões que aparecem na parte inferior da tela. Disponível em telefones com **Interface nativa** ativada, exceto iPhone Duo. Saiba como [[Navegação#Barra de navegação|personalizar a barra de navegação]].

#### Barra de ferramentas do editor

Escolha os botões que aparecem acima do teclado. Saiba como [[Teclado#Personalizar a barra de ferramentas do editor|personalizar a barra de ferramentas do editor]].

#### Comandos do editor

Escolha os comandos listados primeiro em **Comandos** na barra de ferramentas do editor. Saiba como [[Teclado#Personalizar a lista de comandos|personalizar a lista de comandos]].

#### Comando de puxar para baixo

Escolha o comando que é executado quando você puxa para baixo a partir do topo da tela. Saiba mais sobre o [[Aplicativo móvel#Comando de puxar para baixo|comando de puxar para baixo]].

### Avançado

#### Zoom

Controla o nível de zoom geral do app. Ajuste usando o controle deslizante.

#### Menus nativos

Menus em todo o app corresponderão ao sistema operacional. Eles não serão afetados pelo seu tema.

#### Estilo da janela

Determina o estilo da barra de título das janelas do Obsidian. Requer uma reinicialização completa para ter efeito. As opções incluem:

- **Estilo do Obsidian** — Usa o quadro de janela personalizado do Obsidian.
- **Estilo nativo** — Usa o quadro de janela padrão do seu sistema operacional.
- **Quadro oculto** — Oculta a barra de título completamente.

#### Abrir configurações em nova janela

Abra as configurações em sua própria janela em vez de incorporadas ao aplicativo.

## Atalhos de teclado

A página de [[Teclas de atalho]] permite que você visualize, defina e personalize [[Atalhos de edição|atalhos de teclado]] para comandos no Obsidian.

Use a barra de pesquisa para filtrar comandos, e selecione o ícone de filtro para mostrar apenas comandos com teclas de atalho atribuídas. Para adicionar uma tecla de atalho, selecione o ícone de mais (+) ao lado de um comando. Para remover uma tecla de atalho, selecione o ícone X ao lado da combinação de teclas.

## Plugins nativos

[[Plugins nativos]] são plugins integrados que vêm com o Obsidian. Cada plugin adiciona funcionalidades específicas ao app.

Para ativar ou desativar um plugin nativo, selecione o alternador ao lado do nome do plugin. Selecione o ícone de mais ![[lucide-plus-circle.svg#icon]] para visualizar as [[Teclas de atalho]] do plugin. Selecione o ícone de configurações ![[lucide-settings.svg#icon]] para abrir a página de configurações do plugin.

Use a barra de pesquisa para filtrar plugins por nome.

## Plugins da comunidade

[[Plugins da comunidade]] são plugins de terceiros criados pela comunidade do Obsidian. Navegue e instale plugins selecionando **Selecionar**.

### Modo restrito

O [[Segurança de plugins#Modo restrito|Modo restrito]] desabilita todos os plugins da comunidade por segurança. Selecione **Ativar e recarregar** para ativar o modo restrito.

### Plugins atuais

Exibe o número de plugins da comunidade que você tem instalados. Selecione **Verificar atualizações** para verificar atualizações de plugins.

### Plugins instalados

Visualize e gerencie seus plugins da comunidade instalados. Use a barra de pesquisa para filtrar plugins por nome. Cada plugin tem ícones para configurações, teclas de atalho, financiamento, desinstalação e um alternador para ativá-lo ou desativá-lo.
