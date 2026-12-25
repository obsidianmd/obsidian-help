---
permalink: attachments
---
Pode importar [[Formatos de ficheiro aceites]], ou _anexos_, para o seu cofre, como imagens, ficheiros de áudio ou PDFs. Os anexos são ficheiros regulares que pode aceder através do seu sistema de ficheiros. Os anexos podem ser [[Incorporar ficheiros|incorporados]].

## Adicionar um anexo

Pode adicionar anexos ao seu cofre de várias formas. Apenas [[Formatos de ficheiro aceites]] podem ser adicionados.

> [!todo]- Copiar e colar anexos
> Pode colar anexos diretamente nas suas notas. O Obsidian cria um ficheiro com o conteúdo colado na localização predefinida de anexos e [[Incorporar ficheiros|incorpora-o]] na nota.

> [!todo]- Arrastar e soltar anexos
> Se arrastar um ficheiro do seu sistema de ficheiros para um editor aberto, o Obsidian copia o ficheiro para a localização predefinida de anexos e [[Incorporar ficheiros|incorpora-o]] na nota.

 > [!todo]- Transferir anexos para a pasta do cofre
 > Pode transferir um anexo diretamente para o seu cofre, por exemplo se [[Importar notas#Mais formatos|importar do seu navegador]], ou de outras aplicações que guardam ficheiros diretamente no seu sistema de ficheiros.

## Adicionar um anexo no móvel

Ao editar uma nota, selecione **Inserir anexo** ![[lucide-paperclip.svg#icon]] na [[Teclado#Barra de ferramentas do editor|barra de ferramentas do editor]] e, em seguida, escolha o que adicionar:

- **Ficheiros** — Escolha ficheiros do seu dispositivo.
- **Desenho** — Desenhe com caneta, marcador e borracha. No Android, requer a versão 7 ou posterior.
- **Digitalizar** — Digitalize documentos em papel com a câmara. No Android, requer os serviços Google Play.
- **Câmara** — Tire uma fotografia.
- **Fotografias** — Escolha uma ou mais fotografias da sua biblioteca.

O Obsidian guarda o ficheiro na localização predefinida de anexos e incorpora-o na nota.

### Desenhar

Os desenhos são guardados como imagens. O Obsidian adiciona `#invert` à incorporação, para que a tinta preta permaneça legível no modo escuro. Consulte [[Incorporar ficheiros#Inverter uma imagem no modo escuro|Inverter uma imagem no modo escuro]].

### Digitalizar um documento

Após digitalizar as páginas, escolha **Guardar como PDF** para mantê-las num único ficheiro, ou **Guardar como imagens** para guardar cada página separadamente.

## Alterar a localização predefinida de anexos

Por predefinição, os anexos são adicionados à raiz do seu cofre.

Pode alterar a localização predefinida de anexos em **[[Definições]] → Ficheiros e links → Localização predefinida para novos anexos**.

- **Pasta do cofre** adiciona o anexo à raiz do seu cofre.
- **Na pasta especificada abaixo** adiciona o anexo a uma pasta especificada.
- **Na mesma pasta do ficheiro atual** adiciona o anexo à mesma pasta da nota à qual o adicionou.
- **Numa subpasta na pasta atual** adiciona os anexos a uma pasta especificada junto da nota à qual adicionou o anexo. Se não existir, o Obsidian cria-a quando adiciona um anexo.
