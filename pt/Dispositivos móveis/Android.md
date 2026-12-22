---
permalink: android
aliases:
  - Obsidian para Android
---
A aplicação móvel Obsidian para Android traz poderosas capacidades de tomada de notas para o seu dispositivo Android. Pode transferi-la a partir do [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) ou como um [ficheiro APK](https://obsidian.md/download).
Suporta versões do Android 6.0 e superiores.

Esta página cobre funcionalidades específicas do Android, incluindo widgets, mosaicos de Definições Rápidas e atalhos.

## Sincronizar

Para sincronizar as suas notas com o Obsidian no Android, consulte [[Sincronizar notas entre dispositivos]].

## Localização do cofre

Quando iniciar o Obsidian no Android, será solicitado que escolha onde os dados do seu cofre devem ser armazenados. Pode escolher **armazenamento do dispositivo** (recomendado) ou **armazenamento da aplicação**.

### Armazenamento do dispositivo

Com a opção **armazenamento do dispositivo**, os seus dados são armazenados num local partilhado no seu dispositivo. Isto permite que o seu cofre Obsidian seja acedido por outras aplicações e serviços, como ferramentas de [[Sincronizar notas entre dispositivos|sincronização]] de terceiros.

Esta é a opção recomendada porque oferece melhor compatibilidade com ferramentas de sincronização e garante que os seus dados persistem mesmo que desinstale a aplicação. No entanto, esta opção requer permissões adicionais para aceder aos ficheiros do seu dispositivo.

Devido a limitações do Android, o Obsidian irá solicitar acesso a "Todos os ficheiros" para funcionar de forma fiável. A Google recomenda isto para aplicações como o Obsidian que são consideradas "aplicações de gestão de documentos". [Saber mais](https://developer.android.com/training/data-storage/manage-all-files).

A aplicação apenas utiliza esta permissão para o ajudar a aceder aos seus dados no seu dispositivo. Os seus dados nunca são acessíveis para nós. Para saber mais sobre como protegemos os seus dados e garantimos a sua privacidade, visite a nossa [página de Segurança](https://obsidian.md/security).

### Armazenamento da aplicação

Com a opção **armazenamento da aplicação**, os seus dados são armazenados no armazenamento privado da aplicação Obsidian. Isto mantém os seus dados isolados de outras aplicações para maior privacidade.

Esta é uma boa opção se não estiver a utilizar ferramentas de sincronização externas e preferir um isolamento mais restrito ao nível da aplicação para as suas notas.

Com esta opção pode utilizar o [[Introdução ao Obsidian Sync|Obsidian Sync]] e plugins de sincronização de terceiros disponíveis através dos [[Plugins da comunidade]], mas não pode utilizar ferramentas como o Syncthing que dependem de armazenamento partilhado.

> [!warning] Desinstalar o Obsidian eliminará as suas notas locais se estiver a utilizar o armazenamento da aplicação
> Se utilizar a opção **Armazenamento da aplicação**, os dados do seu cofre local serão eliminados se desinstalar a aplicação. Os dados do seu cofre Obsidian noutros dispositivos não serão eliminados.

## Widgets

O Obsidian para Android oferece várias opções de widgets para aceder rapidamente aos seus cofres e notas a partir do ecrã inicial. Os widgets disponíveis incluem:

- **Ver nota** — Mostrar uma nota e o seu conteúdo no ecrã inicial. O widget renderiza formatação Markdown comum, oculta metadados iniciais e tem um limite de 500 linhas. Toque no widget para abrir a nota selecionada.
- **Nova nota** — Criar uma nova nota num cofre.
- **Nota diária** — Abrir a nota diária de hoje.
- **Pesquisar** — Abrir a pesquisa num cofre.
- **Abrir Obsidian** — Iniciar a aplicação Obsidian.

### Adicionar um widget

1. Toque e mantenha premido numa área vazia do ecrã inicial.
2. Selecione **Widgets**.
3. Encontre o Obsidian e selecione o widget que pretende adicionar.

> [!note] Nota
> Os widgets do Obsidian podem ser redimensionados e têm por predefinição o tamanho 2x1. Para redimensionar um widget, toque e mantenha premido, depois arraste as pegas de redimensionamento.

Pode adicionar múltiplos widgets do mesmo tipo para abrir diferentes notas ou executar diferentes pesquisas.

### Personalizar widgets

Para configurar um widget, toque e mantenha premido no ecrã inicial, depois selecione **Editar** ou **Configurar**.

> [!note] Nota
> Ao selecionar um cofre, escolha um da lista ou selecione **Cofre atualmente aberto** para utilizar o cofre que estiver aberto quando usar o widget.
>
> **Cofre atualmente aberto** está disponível para os widgets Nova nota, Nota diária e Pesquisar.
>
> ![[android-currently-open-vault-selection.png|400]]

Opções de configuração do widget **Ver nota**:

![[android-view-note-configuration.png|400]]

Opções de configuração do widget **Nova nota**:

![[android-new-note-configuration.png|400]]

Opções de configuração do widget **Nota diária**:

![[android-daily-note-configuration.png|400]]

Opções de configuração do widget **Pesquisar**:

![[android-search-configuration.png|400]]

> [!note] Atualizar a partir de uma versão anterior
> Widgets criados numa versão anterior podem mostrar **Toque para abrir o Obsidian uma vez para atualizar**. Abra o Obsidian para concluir a atualização.

## Mosaicos de Definições Rápidas

Requer Android 7.0 ou superior.

Adicione um mosaico de Definições Rápidas do Obsidian para acesso rápido à aplicação a partir da cortina de notificações.

- **Abrir nota** — Abrir uma nota específica.
- **Nova nota** — Criar uma nova nota.
- **Nota diária** — Abrir a nota diária de hoje.
- **Pesquisar** — Abrir a pesquisa.
- **Abrir Obsidian** — Iniciar a aplicação Obsidian.

> [!note] Nota
> Só pode adicionar um mosaico de Definições Rápidas de cada tipo.

Os mosaicos utilizam as mesmas opções que os widgets correspondentes. O mosaico **Abrir nota** inclui **Cofre**, **Nota** e **Abrir em**, mas não as opções de apresentação de Ver nota.

### Adicionar um mosaico

1. Abra a cortina de notificações, normalmente deslizando para baixo a partir da barra de estado. Poderá precisar de deslizar novamente para ver mais opções.
2. Selecione **Editar** nos mosaicos de Definições Rápidas.
3. Encontre um mosaico do Obsidian e arraste-o para onde pretender.
4. Para configurar um mosaico, toque e mantenha premido.

Os mosaicos Nova nota, Nota diária e Pesquisar funcionam assim que os adicionar. Tocar num executa a sua ação em vez de abrir a configuração, utilizando o cofre atualmente aberto a menos que tenha escolhido um cofre específico. Remover um mosaico limpa as suas definições.

![[android-tiles.png|400]]

## Atalhos da aplicação

Requer Android 7.1 ou superior.

O Obsidian fornece atalhos da aplicação que pode aceder de várias formas:

- Tocar e manter premido o ícone da aplicação Obsidian.
- Arrastar um atalho para o ecrã inicial.
- Pesquisar por Obsidian no seu launcher.

Atalhos disponíveis:

- **Nova nota** — Criar uma nova nota no seu cofre.
- **Gerir cofres** — Abrir o seletor de cofres para mudar de cofre.
- **Hoje** — Abrir a nota diária de hoje. (Requer o plugin principal Notas Diárias)
- **Nova nota única** — Criar uma nova nota única. (Requer o plugin principal Criador de Notas Únicas)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Os atalhos no Obsidian 1.11 não são configuráveis e serão reformulados em versões posteriores para oferecer opções mais dinâmicas adaptadas às suas notas específicas.
