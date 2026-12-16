<p align="center">
  <a href="https://repliz.com/referral/ud7QqU" title="Repliz"><img src="https://repliz.com/logo.png" alt="Repliz" height="44" valign="middle" /></a>&nbsp;&nbsp;&nbsp;<a href="https://workers.cloudflare.com" title="Cloudflare Workers"><img src="https://cdn.simpleicons.org/cloudflareworkers/F38020" alt="Cloudflare Workers" height="44" valign="middle" /></a>
</p>

<p align="center">
  <a href="https://repliz.com/referral/ud7QqU"><img src="https://img.shields.io/badge/Repliz-Public_API-18181B?style=for-the-badge" alt="Repliz" /></a>
  <a href="https://workers.cloudflare.com"><img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white" alt="Cloudflare Workers" /></a>
  <a href="https://gemini.google.com"><img src="https://img.shields.io/badge/Gemini_Web-MCP_Ready-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini Web" /></a>
</p>

# Repliz MCP for Gemini Web

Server MCP (Model Context Protocol) berbasis **Streamable HTTP** di **Cloudflare Workers** untuk menghubungkan **Gemini Web** ke seluruh **186 endpoint Repliz Public API** menggunakan API Key publik (`HTTP Basic Auth`), tanpa perlu alur OAuth Login with Repliz.

## Fitur
- **Siap untuk Gemini Web** (terhubung langsung melalui `/` atau `/mcp` dengan skema JSON yang kompatibel penuh dengan validator Gemini).
- **186 Tools Repliz Public API** yang di-generate otomatis dari `https://api.repliz.com/public-json`.
- **Autentikasi Repliz via Worker Secrets** (`REPLIZ_ACCESS_KEY` & `REPLIZ_SECRET_KEY`).
- **Opsional Bearer/Query Token** (`MCP_AUTH_TOKEN`) untuk membatasi akses ke server MCP.

## Persiapan & Jalankan Lokal
1. Salin `.dev.vars.example` menjadi `.dev.vars` dan isi Access Key & Secret Key dari dashboard Repliz (**Setting → Public API**):
   ```bash
   cp .dev.vars.example .dev.vars
   ```
2. Jalankan server lokal:
   ```bash
   bun run dev
   ```
3. Cek health endpoint:
   ```bash
   curl http://localhost:8787/health
   ```

## Deploy ke Cloudflare Workers
1. Login ke Cloudflare (jika belum):
   ```bash
   bunx wrangler login
   ```
2. Set secret kredensial Repliz di Worker:
   ```bash
   bunx wrangler secret put REPLIZ_ACCESS_KEY
   bunx wrangler secret put REPLIZ_SECRET_KEY
   ```
   *(Opsional)* Jika ingin melindungi URL `/mcp` dengan token:
   ```bash
   bunx wrangler secret put MCP_AUTH_TOKEN
   ```
3. Deploy:
   ```bash
   bun run deploy
   ```
   Anda akan mendapatkan URL publik HTTPS, misalnya `https://repliz-public-mcp.<subdomain>.workers.dev`.

## Menghubungkan ke Gemini Web

### Cara Cepat (Direct Link)
Buka URL berikut di browser (ganti `<URL_WORKER>` dengan URL Worker Anda, **tanpa** akhiran `/mcp`):
```text
https://gemini.google.com/customize/connectors?mcp_url=https://repliz-public-mcp.<subdomain>.workers.dev
```
Contoh jika menggunakan URL deploy Anda:
```text
https://gemini.google.com/customize/connectors?mcp_url=https://repliz-public-mcp.situsbisnisdotcom.workers.dev
```
Lalu klik **Berikutnya** untuk menghubungkan.

### Cara Manual via Menu Gemini
1. Buka **gemini.google.com** → **Sesuaikan** (*Customize*) → **Konektor** (*Connectors*) → **+ Kustom**.
2. Pada kolom **URL Server MCP**, masukkan URL Worker Anda **tanpa** akhiran `/mcp`:
   - Tanpa token: `https://repliz-public-mcp.<subdomain>.workers.dev`
   - Dengan `MCP_AUTH_TOKEN`: `https://repliz-public-mcp.<subdomain>.workers.dev?token=<MCP_AUTH_TOKEN>` (atau isi header `Authorization: Bearer <MCP_AUTH_TOKEN>` di **Setelan tambahan**).
3. Klik **Berikutnya**.

## Regenerate Tools dari OpenAPI
Jika Repliz merilis endpoint baru di `https://api.repliz.com/public-json`:
```bash
bun run generate
bun run check
```
