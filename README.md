# AGEN — AI Social Studio

Dashboard Next.js untuk mengelola ide konten dengan Gemini dan memicu workflow n8n.

## Deploy tanpa memasang Node.js
1. Hubungkan repo ini ke Vercel: https://vercel.com/new
2. Pilih repository `ahsolihin143-png/agen`.
3. Framework preset: Next.js; Root Directory: `./`.
4. Tambahkan Environment Variables di Vercel Project → Settings → Environment Variables:
   - `GEMINI_API_KEY`: API key Gemini BARU (jangan commit ke GitHub)
   - `GEMINI_MODEL`: `gemini-2.5-flash`
   - `N8N_WEBHOOK_URL`: URL Production webhook n8n
   - `N8N_WEBHOOK_SECRET`: secret acak yang sama dengan validasi workflow n8n (opsional)
5. Klik Deploy. Setelah mengubah env vars, lakukan redeploy.

## Fitur saat ini
- Dashboard responsif
- Generate ide, hook, skrip, caption, CTA dan hashtag melalui Gemini
- Tombol pemicu webhook n8n

## Catatan
Ini adalah fondasi/MVP, bukan sistem autoposting penuh. Integrasi posting ke tiap platform memerlukan OAuth/API resmi masing-masing platform, workflow n8n, penyimpanan aset, dan pengujian. Jangan pernah menaruh API key di kode frontend atau GitHub.
