# Letícia Costa – Site Chef de Eventos

Landing page para Letícia Costa, chef de eventos especializada em comfort food e finger food.
Stack: **Vite + Vanilla JS + HTML + CSS** (sem framework, sem dependências extras).

---

## Como rodar localmente

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
# Acesse http://localhost:5173
```

---

## Como fazer o build de produção

```bash
npm run build
# Arquivos gerados em /dist

# Para visualizar o build localmente antes de subir:
npm run preview
```

---

## Como trocar fotos e textos

### Fotos (placeholders → fotos reais)

Procure no `index.html` pelos comentários marcados com `<!-- TODO: foto real aqui -->`.
Cada `<img>` tem um `src` apontando para `picsum.photos` (placeholder).

**Para trocar uma foto:**
1. Salve a foto na pasta `/public/` (ex: `/public/hero.jpg`)
2. Substitua o `src` no HTML:
   ```html
   <!-- Antes -->
   src="https://picsum.photos/seed/.../600/750"
   <!-- Depois -->
   src="/hero.jpg"
   ```
3. Mantenha os atributos `width`, `height` e `alt` atualizados.

**Tamanhos recomendados:**
- Hero (lateral direita): 560x700px, proporção 4:5
- Sobre (seção sobre): 480x580px, proporção 4:5
- Galeria (quadradas): 500x500px
- Galeria (tall/altas): 400x600px
- Galeria (wide/largas): 700x400px
- OG image (compartilhamento social): 1200x630px → salvar como `/public/og-image.jpg`

### Dados de contato (campos `[PREENCHER]`)

Busque no `index.html` por `[PREENCHER]` ou `XXXXXXXXXXX`:

| Campo | Onde encontrar | O que substituir |
|---|---|---|
| Número do WhatsApp | `wa.me/55XXXXXXXXXXX` (vários lugares) | DDD + número, apenas dígitos (ex: `wa.me/5511999999999`) |
| E-mail | `[PREENCHER EMAIL]` | endereço de e-mail real |
| Cidade/região | `[PREENCHER CIDADE]` | nome da cidade de atendimento |
| Estado | `[PREENCHER ESTADO]` | sigla do estado (ex: SP) |
| Depoimentos | `[PREENCHER - Nome...]` | nome e cargo/evento do cliente |

### SEO e Schema.org

No `<head>` do `index.html`:
- `<title>` – já otimizado, substitua `[PREENCHER CIDADE]` pela cidade real
- `<meta name="description">` – idem
- `og:url` e `canonical` – substitua por `https://seudominio.com.br`
- `og:image` – após publicar, este arquivo deve estar em `https://seudominio.com.br/og-image.jpg`
- Script `ld+json` – preencha `telephone`, `email`, `addressLocality`, `addressRegion`

---

## Como publicar (Vercel ou Netlify)

### Vercel (recomendado)

1. Suba o projeto para um repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em "New Project"
3. Importe o repositório
4. As configurações são detectadas automaticamente (Vite)
5. Clique em "Deploy"

### Netlify

1. Suba o projeto para um repositório no GitHub
2. Acesse [netlify.com](https://app.netlify.com) e clique em "Add new site"
3. Conecte ao repositório
4. Em "Build settings":
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Clique em "Deploy site"

### Domínio personalizado

Após o deploy, configure seu domínio no painel do Vercel ou Netlify em "Domain settings".
Lembre de atualizar `og:url` e `canonical` no `index.html` para o domínio real.

---

## Checklist antes de publicar

- [ ] Número de WhatsApp substituído em **todos** os links (são 5 ocorrências)
- [ ] E-mail preenchido
- [ ] Cidade/região de atendimento preenchida
- [ ] Fotos reais adicionadas (substituir picsum.photos)
- [ ] Imagem OG (`/public/og-image.jpg`) adicionada para compartilhamento social
- [ ] Depoimentos reais preenchidos
- [ ] URL do site (`og:url` e `canonical`) atualizada no `<head>`
- [ ] Schema.org (`ld+json`) com dados reais
- [ ] `npm run build` rodando sem erros
