<p align="center">
  <a href="https://repliz.com/referral/ud7QqU" title="Repliz MCP for Gemini Web"><img src="./assets/logo.svg" alt="Repliz MCP for Gemini Web" height="88" /></a>
</p>

<p align="center">
  <a href="https://repliz.com/referral/ud7QqU"><img src="https://img.shields.io/badge/Repliz-Public_API-18181B?style=for-the-badge" alt="Repliz" /></a>
  <a href="https://workers.cloudflare.com"><img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white" alt="Cloudflare Workers" /></a>
  <a href="https://gemini.google.com"><img src="https://img.shields.io/badge/Gemini_Web-MCP_Ready-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini Web" /></a>
</p>

# Repliz MCP for Gemini Web

Server MCP (Model Context Protocol) berbasis **Streamable HTTP** di **Cloudflare Workers** untuk menghubungkan **Gemini Web** ke seluruh **186 endpoint Repliz Public API** menggunakan API Key publik (`HTTP Basic Auth`), tanpa perlu alur OAuth Login with Repliz.

## Panduan Social Media Automation (Web Gemini AI Pro + Repliz)

Dengan menghubungkan **Gemini AI Pro (Web)** ke **Repliz** melalui server MCP ini, Anda bisa menjalankan alur kerja otomasi media sosial lintas 12 platform langsung dari chat Gemini:

1. **Siapkan Akun & API Key Repliz** — Pastikan akun media sosial Anda sudah terhubung di [dashboard Repliz](https://repliz.com/referral/ud7QqU) (**Setting → Public API** untuk mengambil Access Key & Secret Key).
2. **Deploy MCP Server ke Cloudflare Workers** — Jalankan sekali saja untuk mendapatkan URL HTTPS publik Anda sendiri.
3. **Hubungkan ke Gemini Web** — Tempel URL Worker Anda di [Konektor Kustom Gemini](https://gemini.google.com/customize/connectors) lalu mulai memberi perintah dalam bahasa natural.

### Contoh Prompt Automation di Gemini Web
- **Moderasi & Balas Komentar:** *"Cek komentar yang statusnya pending di semua akun, lalu buatkan balasan ramah dan kirim untuk 3 komentar terbaru."*
- **Riset Konten & Tren:** *"Cari topik yang sedang ramai di Threads tentang AI marketing, lalu rangkum ide kontennya."*
- **Penjadwalan Posting:** *"Jadwalkan postingan ke Instagram dan Threads besok jam 09:00 WIB dengan caption ini."*
- **Monitoring & Kontak:** *"Tampilkan daftar kontak yang perlu follow-up dan ringkas statistik akun minggu ini."*

## Fitur
- **Siap untuk Gemini Web** (terhubung langsung melalui `/` atau `/mcp` dengan skema JSON yang kompatibel penuh dengan validator Gemini).
- **186 Tools Repliz Public API** yang di-generate otomatis dari `https://api.repliz.com/public-json`.
- **Opsional 3 Tools ImageKit** (`imagekit_upload_media`, `imagekit_list_files`, `imagekit_delete_file`) untuk hosting gambar, video **MP4**, atau PDF tanpa perlu langganan Repliz Storage add-on (otomatis menyertakan `instructions` MCP agar Gemini memprioritaskan ImageKit).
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
   *(Opsional)* Jika menggunakan **ImageKit** untuk media (gambar/video MP4) tanpa Repliz Storage add-on:
   ```bash
   bunx wrangler secret put IMAGEKIT_PRIVATE_KEY
   bunx wrangler secret put IMAGEKIT_URL_ENDPOINT
   ```
   *(Opsional)* Jika ingin melindungi URL MCP dengan token:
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

### Tips Media (Gambar & Video MP4) dengan ImageKit
Jika `IMAGEKIT_PRIVATE_KEY` terpasang, server MCP otomatis mengirim `instructions` ke Gemini agar memakai `imagekit_list_files` / `imagekit_upload_media` sebelum `repliz_create_schedule`. Anda juga dapat menambahkan aturan ini di **Gemini → Settings → Saved info** (atau di **Gem**):
> *"Untuk media (gambar atau video MP4) yang akan dijadwalkan ke Repliz, selalu cari atau upload menggunakan tool ImageKit (`imagekit_list_files` / `imagekit_upload_media`), jangan pakai Repliz Storage."*

## Regenerate Tools dari OpenAPI
Jika Repliz merilis endpoint baru di `https://api.repliz.com/public-json`:
```bash
bun run generate
bun run check
```
