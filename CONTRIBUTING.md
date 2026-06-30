# Guía de contribución

Gracias por ayudar a mejorar Cursor QR. El objetivo del proyecto es mantener una herramienta simple, confiable y lista para eventos donde se imprimen QR para referrals de Cursor o enlaces personalizados.

## Principios del proyecto

- Mantén el flujo principal directo: elegir tipo de QR, pegar o cargar CSV/XLSX, revisar vista previa y descargar PDF.
- Conserva la experiencia bilingüe. Todo texto visible debe existir en español e inglés dentro de `src/lib/i18n.ts`.
- Respeta tema claro, oscuro y sistema usando los tokens de `src/app/globals.css`.
- No agregues backend si la necesidad puede resolverse en cliente. Los códigos no deben almacenarse en servidor.
- Evita refactors grandes mezclados con cambios funcionales.

## Antes de cambiar código

- Revisa `AGENTS.md`; este proyecto usa Next.js 16 y requiere consultar la documentación local en `node_modules/next/dist/docs/` antes de tocar rutas, layouts o APIs de Next.
- Mantén los defaults documentados:
  - Producción: `https://qrcursor.vercel.app/`
  - Cursor referral: `https://cursor.com/referral?code=`
  - Enlace personalizado: `https://cursor.com/referral?code=`
- Si agregas un nuevo tipo de QR, modela el caso explícitamente en `QRType` y usa `switch` exhaustivo con `never`.
- No uses `any` ni `(variable as any)`. Define o extiende tipos específicos.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Validación obligatoria

Antes de abrir un PR o pedir un commit:

```bash
npm run lint
npm run typecheck
npm run build
```

También puedes usar:

```bash
npm run check
```

Si el usuario pide un commit, primero ejecuta build, corrige errores o warnings, y vuelve a ejecutar build hasta que esté limpio.

## Cambios de UI

- Verifica mobile y desktop.
- Revisa tema claro, oscuro y sistema.
- Evita textos que se salgan de botones, tarjetas o inputs.
- Reutiliza patrones existentes: paneles, botones, campos, selector segmentado y tokens CSS.
- No agregues imágenes decorativas innecesarias. El logo oficial vive en `public/Logos Cursor/`.

## Cambios de QR y CSV/XLSX

- Cursor referral espera códigos; el QR apunta a la URL de referral de Cursor.
- Enlace personalizado acepta códigos, URLs completas y URLs sin esquema.
- Si modificas parsing CSV/XLSX, conserva detección de columnas para ambos modos:
  - Cursor referral: `codes_promotional`, `promotional_code`, `promo_code`, `code`, `codes`, `coupon`.
  - Enlace personalizado: `url`, `link`, `redeem_url`, `redemption_url`, `target_url`, `event_url`, `code`, `codes`.
- Mantén `QREntry` como contrato para preview y PDF.

## Pull requests

Incluye:

- Problema o mejora que resuelve.
- Cambios principales.
- Capturas si cambia la interfaz.
- Comandos de verificación ejecutados.
- Riesgos o casos manuales revisados.

## Deployment

Producción está en Vercel:

[https://qrcursor.vercel.app/](https://qrcursor.vercel.app/)

Deploy manual desde una sesión autenticada:

```bash
npx vercel@latest deploy --prod
```

Si se configura integración GitHub en Vercel, los deploys deben ejecutarse desde la rama definida como producción.

---

# Contributing Guide

Cursor QR should remain simple, reliable, and ready for events that print QR codes for Cursor referrals or custom links.

## Project Rules

- Keep the main flow direct: choose QR type, paste or upload CSV/XLSX, preview, download PDF.
- Keep the UI bilingual. Every visible string must exist in Spanish and English in `src/lib/i18n.ts`.
- Preserve light, dark, and system themes using the tokens in `src/app/globals.css`.
- Do not add a backend unless the product requirement truly needs one.
- Avoid mixing large refactors with functional changes.

## Required Checks

Run before opening a PR or requesting a commit:

```bash
npm run check
```

This runs linting, TypeScript validation, and the production build.

## Production

Production URL:

[https://qrcursor.vercel.app/](https://qrcursor.vercel.app/)
