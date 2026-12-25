---
permalink: android
aliases:
  - Obsidian/Aplicativo Android
  - Obsidian para Android
---
O aplicativo móvel Obsidian para Android traz poderosas capacidades de anotações para o seu dispositivo Android. Você pode baixá-lo no [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) ou como um [arquivo APK](https://obsidian.md/download).
Ele suporta versões do Android 6.0 e superiores.

Esta página cobre recursos específicos do Android, incluindo opções de armazenamento do cofre, blocos de Configurações Rápidas e atalhos do aplicativo. Veja também [[Widgets]] e [[Captura rápida]].

## Sincronização

Para sincronizar suas notas com o Obsidian no Android, veja [[Sincronizar suas notas entre dispositivos]].

## Localização do cofre

Ao iniciar o Obsidian no Android, será solicitado que você escolha onde os dados do seu cofre devem ser armazenados. Você pode escolher **armazenamento do dispositivo** (recomendado) ou **armazenamento do aplicativo**.

### Armazenamento do dispositivo

Com a opção **armazenamento do dispositivo**, seus dados são armazenados em um local compartilhado no seu dispositivo. Isso permite que seu cofre do Obsidian seja acessado por outros aplicativos e serviços, como ferramentas de [[Sincronizar suas notas entre dispositivos|sincronização]] de terceiros.

Esta é a opção recomendada porque oferece melhor compatibilidade com ferramentas de sincronização e garante que seus dados persistam mesmo se você desinstalar o aplicativo. No entanto, esta opção requer permissões adicionais para acessar os arquivos do seu dispositivo.

Devido a limitações do Android, o Obsidian solicitará acesso a "Todos os arquivos" para funcionar de forma confiável. O Google recomenda isso para aplicativos como o Obsidian, que são considerados "aplicativos de gerenciamento de documentos". [Saiba mais](https://developer.android.com/training/data-storage/manage-all-files).

O aplicativo usa essa permissão apenas para ajudá-lo a acessar seus dados no seu dispositivo. Seus dados nunca são acessíveis para nós. Para saber mais sobre como protegemos seus dados e garantimos sua privacidade, visite nossa [página de Segurança](https://obsidian.md/security).

### Armazenamento do aplicativo

Com a opção **armazenamento do aplicativo**, seus dados são armazenados no armazenamento privado do aplicativo Obsidian. Isso mantém seus dados isolados de outros aplicativos para maior privacidade.

Esta é uma boa opção se você não está usando nenhuma ferramenta de sincronização externa e prefere um isolamento mais rígido no nível do aplicativo para suas notas.

Com esta opção, você pode usar o [[Introdução ao Obsidian Sync|Obsidian Sync]] e plugins de sincronização de terceiros disponíveis através dos [[Plugins da comunidade]], mas não pode usar ferramentas como o Syncthing que dependem de armazenamento compartilhado.

> [!warning] Desinstalar o Obsidian excluirá suas notas locais se você estiver usando o armazenamento do aplicativo
> Se você usar a opção **Armazenamento do aplicativo**, os dados do seu cofre local serão excluídos se você desinstalar o aplicativo. Os dados do seu cofre do Obsidian em outros dispositivos não serão excluídos.

## Blocos de Configurações Rápidas

Requer Android 7.0 ou superior.

Adicione um bloco de Configurações Rápidas do Obsidian para acesso rápido ao aplicativo a partir da cortina de notificações.

- **Captura rápida 1–4** — Abrir [[Captura rápida]] usando um local ou tipo de captura configurado.
- **Abrir nota** — Abrir uma nota específica.
- **Nova nota** — Criar uma nova nota.
- **Nota diária** — Abrir a nota diária de hoje.
- **Localizar** — Abrir a pesquisa.
- **Abrir Obsidian** — Iniciar o aplicativo Obsidian.

> [!note] Nota
> Você só pode adicionar um bloco de Configurações Rápidas de cada tipo.

Os blocos usam as mesmas opções dos widgets correspondentes. O bloco **Abrir nota** inclui **Cofre**, **Nota** e **Abrir em**, mas não as opções de exibição de Visualizar nota.

### Adicionar um bloco

1. Abra sua cortina de notificações, normalmente deslizando para baixo a partir da barra de status. Pode ser necessário deslizar novamente para ver mais opções.
2. Selecione **Edição** nos blocos de Configurações Rápidas.
3. Encontre um bloco do Obsidian e arraste-o para onde desejar.
4. Para configurar um bloco, toque e segure-o.

Os blocos Nova nota, Nota diária e Localizar funcionam assim que você os adiciona. Tocar em um executa sua ação em vez de abrir sua configuração, usando o cofre aberto atualmente, a menos que você tenha escolhido um cofre específico. Remover um bloco limpa suas configurações.

![[android-tiles.png|400]]

## Atalhos do aplicativo

Requer Android 7.1 ou superior.

O Obsidian fornece atalhos de aplicativo que podem ser acessados de várias maneiras:

- Toque e segure o ícone do aplicativo Obsidian.
- Arraste um atalho para sua tela inicial.
- Pesquise por Obsidian no seu launcher.

Atalhos disponíveis:

- **Nova nota** — Criar uma nova nota no seu cofre.
- **Gerenciar cofres** — Abrir o seletor de cofres para trocar de cofre.
- **Hoje** — Abrir a nota diária de hoje. (Requer o plugin principal Notas Diárias)
- **Nova nota única** — Criar uma nova nota única. (Requer o plugin principal Criador de notas únicas)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Os atalhos no Obsidian 1.11 não são configuráveis e serão reformulados em versões posteriores para oferecer opções mais dinâmicas adaptadas às suas notas específicas.
