# OCT CFO — Vercel-ready demo

**Listo para desplegar** desde GitHub → Vercel sin cambios adicionales.

## Deploy (GitHub → Vercel)
1. Sube esta carpeta a un repo nuevo en GitHub (el `package.json` debe quedar en la raíz).
2. En Vercel: **Add New → Project → Import from GitHub** y elige el repo.
3. Vercel detectará Next.js automáticamente. No cambies nada.
4. **Deploy**. En ~1–2 min tendrás la URL pública.

## Local
```bash
npm i
npm run dev
# http://localhost:3000
```

## Incluye
- Landing (pricing, políticas) + login demo
- App con pestañas: Dashboard, P&L, Impuestos, Ingresos, Gastos, Conciliación, Repositorio, Configuración
- Drag&drop con OCR mock
- Dark mode por defecto
