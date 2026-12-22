---
permalink: connectors
aliases:
  - skills
cover: Attachments/Connectors cover.jpg
cssclasses: null
description: 'Obsidian''ı yapay zeka ajanlarına bağlayın, böylece kasanızla ve Obsidian dosya biçimleriyle çalışabilirler.'
---
Bağlayıcılar, verilerinizin tam sahipliğini korurken ajanlara Obsidian'a kolayca erişim vermenizi sağlar. Obsidian Bağlayıcıları; Claude, ChatGPT, Antigravity, Cursor, GitHub Copilot, Grok Bot, Hermes, Kiro, Muse, OpenClaw, OpenCode ve [daha birçoğu](https://agentskills.io/clients) dahil olmak üzere çeşitli uygulamalar için kullanılabilir.

Bu, ajanlarınızın şunları öğrenebileceği anlamına gelir:

- [[Obsidian Flavored Markdown]] ile [[Dahili bağlantılar|wiki bağlantıları]], gömüler, vurgulu bloklar ve [[Özellikler|özellikler]] kullanarak notlar yazma.
- [[Tabanlara giriş|Tabanlar]] ve [[Tuval|Canvas]] dosyaları oluşturma ve düzenleme.
- Çalışan uygulamada [[Obsidian CLI]] ile notları arama, okuma ve yönetme.
- [[Obsidian Headless]] kullanarak masaüstü uygulaması olmadan kasaları senkronize etme ve yayınlama.

Obsidian Bağlayıcıları ve açık kaynak beceriler [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills) adresinde mevcuttur.

## Kurulum

Ajanınızın uygulamasındaki pazar yeri veya eklenti dizininde arama yaparak Obsidian Bağlayıcılarını bulabilirsiniz. Ayrıca ajanınıza bu sayfaya bir bağlantı gönderebilirsiniz.

### Claude

Resmi Claude eklenti dizininden [Obsidian](https://claude.ai/customize/plugins/id/a38fa062-ebd3-48e0-9a0a-1875a6e94ad5%40anthropic-plugin-directory) ekleyin.

Claude Code CLI için şunu kullanın:

```shell
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

Daha sonra yeni becerileri almak için `claude plugin update obsidian@obsidian-skills` komutunu çalıştırın.

### ChatGPT

ChatGPT eklenti dizininden [Obsidian](https://chatgpt.com/plugins/plugins_6aee4fde227881919d61b034b1c31096) ekleyin. Eklenti ChatGPT, Codex ve Dots'ta çalışır.

### Antigravity

Antigravity Marketplace'ten [Obsidian](https://antigravity.google/docs/marketplace/?plugin=obsidian#browse-marketplace-plugins) yükleyin veya şunu çalıştırın:

```shell
agy plugin install obsidian@antigravity-plugins-partners
```

### Grok Bot

[Obsidian for Grok Bot](https://x.ai/bot/plugin/88871845) sayfasını açın ve **Add to Grok Bot** seçeneğini seçin.

### Muse

Muse'dan https://github.com/obsidianmd/obsidian-skills adresindeki becerileri yüklemesini isteyin.

Muse, Meta'nın bulutunda çalışır, bu nedenle `obsidian-cli` becerisi orada çalışmaz. Muse'da Obsidian Headless kullanıyorsanız, giriş yaparsınız ve kasanız Meta'nın bulutunda senkronize edilir.

### Cursor

Cursor Marketplace'ten [Obsidian](https://cursor.com/marketplace/obsidian) yükleyin.

### Hermes Agent

Hermes Marketplace'ten [Obsidian](https://hermes-agent.nousresearch.com/marketplace/obsidian) yükleyin veya şunu çalıştırın:

```shell
hermes plugins install obsidian
```

### Kiro

```shell
kiro-cli powers install obsidian
```

### OpenClaw

ClawHub'dan [Obsidian](https://clawhub.ai/obsidian/plugins/obsidian) yükleyin veya şunu çalıştırın:

```shell
openclaw plugins install @obsidian/obsidian
```

### GitHub Copilot, OpenCode ve diğer ajanlar

Hangi ajanlara yükleneceğini soran [npx skills](https://github.com/vercel-labs/skills) ile yükleyin:

```shell
npx skills add https://github.com/obsidianmd/obsidian-skills
```

Elle yüklemek için `plugins/obsidian/skills/` içindeki klasörleri ajanınızın beceriler klasörüne kopyalayın, örn. GitHub Copilot için `~/.copilot/skills/`.

## Dahil edilen beceriler

| Beceri              | Ne yapar                                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `obsidian-markdown` | [[Obsidian Flavored Markdown]] notları oluşturma ve düzenleme.                                                                |
| `obsidian-bases`    | Görünümler, filtreler, formüller ve özetlerle [[Tabanlar söz dizimi\|Tabanlar]] oluşturma ve düzenleme.                       |
| `json-canvas`       | [JSON Canvas](https://jsoncanvas.org/) biçimini kullanarak [[Tuval\|Canvas]] dosyaları oluşturma ve düzenleme.                 |
| `obsidian-cli`      | Eklenti ve tema geliştirme dahil olmak üzere [[Obsidian CLI]] aracılığıyla kasanızla etkileşim kurma.                         |
| `obsidian-headless` | [[Obsidian Headless]] ile komut satırından kasaları senkronize etme ve yayınlama.                                              |
| `defuddle`          | [Defuddle](https://github.com/kepano/defuddle) kullanarak web sayfalarından temiz Markdown çıkarma.                           |
| `knap`              | [Knap](https://github.com/obsidianmd/knap) kullanarak JSON veya CSV verilerinden Markdown şablonları oluşturma.               |

## Gereksinimler

`obsidian-cli` becerisi, [[Obsidian CLI#Obsidian CLI'ı Kurma|Obsidian CLI'nin açık]] olduğu Obsidian masaüstü uygulamasının çalışıyor olmasını ve bilgisayarınızda komut çalıştırabilen bir ajanı gerektirir.

Markdown, Tabanlar ve Canvas becerileri yalnızca dosya biçimlerini tanımlar, bu nedenle kasanızdaki dosyaları okuyup yazabilen herhangi bir ajanda çalışırlar.

Defuddle, Knap ve Obsidian Headless, becerilerle birlikte paketlenmeyen ayrı araçlardır. Biri eksik olduğunda, beceri npm'den yüklemeden önce izin ister.

## Gizlilik

Obsidian Bağlayıcıları kendi başlarına hiçbir şey göndermez. Bir ajan bunları kullandığında, okuduğu notlar konuşmanın parçası olur ve kullandığınız yapay zeka modeli tarafından işlenir. Hassas notlar içeren bir kasaya yönlendirmeden önce ajanınızın gizlilik politikasını inceleyin.
