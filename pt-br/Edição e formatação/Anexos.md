---
permalink: attachments
aliases:
  - Como/Gerenciar anexos
---
Você pode importar [[Formatos de arquivo aceitos]], ou _anexos_, para o seu cofre, como imagens, arquivos de áudio ou PDFs. Anexos são arquivos regulares que você pode acessar usando seu sistema de arquivos. Anexos podem ser [[Incorporar arquivos|incorporados]].

## Adicionar um anexo

Você pode adicionar anexos ao seu cofre de várias maneiras. Apenas [[Formatos de arquivo aceitos]] podem ser adicionados.

> [!todo]- Copiar e colar anexos
> Você pode colar anexos diretamente em suas notas. O Obsidian cria um arquivo com o conteúdo colado na localização padrão de anexos e o [[Incorporar arquivos|incorpora]] na nota.

> [!todo]- Arrastar e soltar anexos
> Se você arrastar um arquivo do seu sistema de arquivos para um editor aberto, o Obsidian copia o arquivo para a localização padrão de anexos e o [[Incorporar arquivos|incorpora]] na nota.

 > [!todo]- Baixar anexos para a pasta do cofre
 > Você pode baixar um anexo diretamente para o seu cofre, por exemplo, se você [[Importar notas#Mais formatos|importar do seu navegador]], ou de outros aplicativos que salvam arquivos diretamente no seu sistema de arquivos.

## Adicionar um anexo no celular

Ao editar uma nota, selecione **Inserir anexo** ![[lucide-paperclip.svg#icon]] na [[Teclado#Barra de ferramentas do editor|barra de ferramentas do editor]] e escolha o que adicionar:

- **Arquivos** — Escolha arquivos do seu dispositivo.
- **Desenho** — Desenhe com caneta, marcador e borracha. No Android, necessita da versão 7 ou posterior.
- **Digitalizar** — Digitalize documentos em papel com sua câmera. No Android, necessita dos serviços do Google Play.
- **Câmera** — Tire uma foto.
- **Fotos** — Escolha uma ou mais fotos da sua biblioteca.

O Obsidian salva o arquivo na localização padrão de anexos e o incorpora na nota.

### Desenhar

Os desenhos são salvos como imagens. O Obsidian adiciona `#invert` à incorporação, para que a tinta preta permaneça legível no modo escuro. Veja [[Incorporar arquivos#Inverter uma imagem no modo escuro|Inverter uma imagem no modo escuro]].

### Digitalizar um documento

Após digitalizar as páginas, escolha **Salvar como PDF** para mantê-las em um único arquivo, ou **Salvar como imagens** para salvar cada página separadamente.

## Alterar a localização padrão de anexos

Por padrão, os anexos são adicionados à raiz do seu cofre.

Você pode alterar a localização padrão de anexos em **[[Configurações]] → Arquivos e links → Pasta padrão para salvar novos arquivos**.

- **Raiz do cofre** adiciona o anexo à raiz do seu cofre.
- **Na pasta especificada abaixo** adiciona o anexo a uma pasta especificada.
- **Na mesma pasta que o arquivo atual** adiciona o anexo na mesma pasta que a nota à qual você o adicionou.
- **Numa subpasta dentro da pasta em uso** adiciona anexos a uma pasta especificada ao lado da nota à qual você adicionou o anexo. Se ela não existir, o Obsidian a cria quando você adiciona um anexo.
