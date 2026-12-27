---
permalink: publish/domains
mobile: true
aliases:
  - Opsætning på eget domæne
  - Obsidian Publish/Opsætning på eget domæne
---
Du kan opsætte dit eget domæne eller underdomæne for dit [[Introduktion til Obsidian Publish|Obsidian Publish]]-websted.

> [!warning] Advarsel
> Vi understøtter i øjeblikket kun opsætning af brugerdefinerede domæner med følgende metoder:
>
> - [[#Opsætning ved hjælp af CloudFlare]] med [tilstanden Full](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full/).
> - [[#Opsætning ved brug af en proxy]]
>
> Vi har endnu ikke mulighed for at anskaffe et SSL-certifikat på dine vegne.

## Opsætning ved hjælp af CloudFlare

Den nemmeste måde at opsætte dit eget domæne eller underdomæne er at oprette en konto hos [CloudFlare](https://cloudflare.com) og lade CloudFlare håndtere dit domænes DNS.

I de følgende trin bruger du CloudFlare til at konfigurere et brugerdefineret domæne til dit Obsidian Publish-websted. Du kan bruge enten et roddomæne (`mysite.com`) eller et underdomæne (`notes.mysite.com`).

> [!important] Vigtigt
> CloudFlare er den **eneste officielt understøttede udbyder** til opsætning af brugerdefinerede domæner. De følgende trin vil sandsynligvis ikke fungere hos andre udbydere.

**CloudFlare:**

1. Åbn det domæne i Cloudflare, hvor du vil hoste dit Publish-websted, f.eks. `mysite.com`, selv hvis du vil bruge et underdomæne som `notes.mysite.com`.
2. Gå til **DNS** og klik på **Add Record**.
3. Markér **CNAME**.
4. I **name** skriver du dit domæne eller underdomæne, f.eks. `notes.mysite.com`.
5. Skriv `publish-main.obsidian.md` i **target**. Du skal ikke skrive din personlige under-URL her. Obsidian Publish håndterer dette fra din konfiguration.
6. Sørg for, at **proxy status** er aktiveret. Den bør være aktiveret som standard.
7. Gå til **SSL/TLS** og sæt SSL/TLS-krypteringstilstanden til "Full" for at konfigurere SSL/TLS-certifikatet automatisk.

> [!note] Note
> For at omdirigere både `mysite.com` og `www.mysite.com` til Obsidian Publish skal du oprette en [sideregel](https://support.cloudflare.com/hc/en-us/articles/200172336-Creating-Page-Rules) med følgende indstillinger:
>
> - URL-match: `www.mysite.com/*`
> - Videresend URL – 301 permanent omdirigering
> - Omdirigerings-URL: `https://mysite.com/$1`
>
> Når du har oprettet sidereglen, skal du oprette en CNAME-post for `www.mysite.com`, ligesom du gjorde for `mysite.com`.

**Obsidian:**

1. Åbn Obsidian på din computer.
2. Åbn [[Fastgjorte kommandoer|kommandopaletten]] og kør **Udgiv: Udgiv ændringer...**.
3. Under **Udgiv ændringer** skal du vælge **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]].
4. Klik på **Konfigurer** ved siden af **Brugerdefineret domæne**.
5. Skriv URL'en til dit domæne eller underdomæne i feltet **Brugerdefineret URL**. Sørg for at udelade `www.` i feltet.

> [!note] Note
> Hvis dit brugerdefinerede domæne ender i en omdirigeringssløjfe, skyldes det sandsynligvis, at krypteringstilstanden i CloudFlare er sat til "Flexible" i stedet for "Full".

## Opsætning ved brug af en proxy

Du kan også konfigurere SSL/TLS til dit brugerdefinerede domæne ved hjælp af din egen webserver.

Hvis du allerede hoster et websted på dit eget domæne eller underdomæne, kan du også benytte denne mulighed og konfigurere dit websted til at indlæse dit Obsidian Publish-websted under en bestemt URL-sti i stedet for at hoste hele webstedet.

Videresend alle anmodninger under denne URL-sti via proxyen til `https://publish.obsidian.md/serve?url=mysite.com/my-notes/...`, og konfigurer webstedsindstillingerne i Obsidian til at bruge den samme URL-sti ved at sætte **Brugerdefineret URL** til `mysite.com/my-notes`.

Du kan også opsætte Obsidian Publish under en URL-sti på et websted, du ejer. For eksempel `https://mysite.com/my-notes/`. Du skal hoste din egen server og videresende alle anmodninger via proxyen til vores server på `https://publish.obsidian.md/` for at kunne gøre dette.

De følgende eksempler på proxyopsætning viser nogle almindelige måder at gøre det på.

### NGINX

Tilføj følgende til din NGINX-konfiguration:

```nginx
location /mine-noter {
  proxy_pass https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter/;
  proxy_ssl_server_name on;
  proxy_set_header Host publish.obsidian.md;
}
```


Nogle brugere har rapporteret, at det kan være nødvendigt at tilføje `$request_uri` til `proxy_pass`:

```nginx
location /mine-noter {
  proxy_pass https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter$request_uri;
  proxy_ssl_server_name on;
  proxy_set_header Host publish.obsidian.md;
}
```

### Apache

Tilføj følgende til `.htaccess`:

```htaccess
RewriteEngine  on
RewriteRule    "^mine-noter/(.*)$"  "https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter/$1"  [L,P]
```

> [!note] Note
> `mod_rewrite` skal være aktiveret, og det kan også være nødvendigt at konfigurere [SSLProxyEngine](https://stackoverflow.com/questions/40938148/reverse-proxy-for-external-url-apache).

### Netlify

[Konfigurer omdirigeringer](https://docs.netlify.com/routing/redirects/#syntax-for-the-netlify-configuration-file) i `netlify.toml`:

```plain
[[redirects]]
  from = "https://mitwebsted.dk/mine-noter/*"
  to = "https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter/:splat"
  status = 200
  force = true
```

### Vercel

[Konfigurer regler for omskrivning af URL'er](https://vercel.com/docs/configuration#project/rewrites) i `vercel.json`:

```json
{
  ...

  "rewrites": [
    {
      "source": "/mine-noter/",
      "destination": "https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter"
    },
    {
      "source": "/mine-noter/:path*",
      "destination": "https://publish.obsidian.md/serve?url=mitwebsted.dk/mine-noter/:path*"
    }
  ]
}
```

### Caddy

```plain
mitwebsted.dk {
  encode zstd gzip
  handle /mine-noter* {
    reverse_proxy https://publish.obsidian.md {
      header_up Host {upstream_hostport}
    }
    rewrite * /serve?url=mitwebsted.dk{path}
  }
}
```

### Traefik

Dette minimale uddrag af konfigurationen omdirigerer `mysite.com` til Obsidian Publish.
Se [Traefik-dokumentationen](https://doc.traefik.io/traefik/routing/overview/)
for et komplet eksempel.

```yaml
http:
  routers:
    mysite:
      rule: Host(`mysite.com`)
      service: obsidian-publish
      middlewares:
        - "publish-headers"
  services:
    obsidian-publish:
      loadBalancer:
        servers:
          - url: https://publish.obsidian.md
  middlewares:
    publish-headers:
      headers:
        customRequestHeaders:
          Host: "publish.obsidian.md"
          x-obsidian-custom-domain: "mysite.com"
```

### Understøttede HTTP-headere med X-præfiks

Hvis din proxytjeneste ikke understøtter stier i forespørgselsparametre, kan du bruge `https://publish.obsidian.md/` med den brugerdefinerede header `x-obsidian-custom-domain` sat til dit websteds URL `mysite.com/my-subpath`.

## Omdirigering af det gamle websted til det brugerdefinerede domæne

Hvis du vil omdirigere dine besøgende fra det gamle websted på `publish.obsidian.md` til dit nye brugerdefinerede domæne, skal du aktivere indstillingen **Omdiriger til dit brugerdefinerede domæne**, når du konfigurerer dit brugerdefinerede domæne.

## Fejlsøgning

Når du har sat dit eget domæne op, kan det være nødvendigt at rydde browserens cache, hvis du tidligere har besøgt dit websted via linket `https://publish.obsidian.md/slug`. Ellers fungerer visse ting muligvis ikke korrekt, f.eks. skrifttyper, grafer eller adgang med adgangskode. Det skyldes sikkerhedsrestriktioner på tværs af domæner i moderne browsere. Dine besøgende bør aldrig støde på problemet, hvis du kun lader dem bruge dit brugerdefinerede domæne.
