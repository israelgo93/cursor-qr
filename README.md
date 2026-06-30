<p align="center">
  <a href="https://qrcursor.vercel.app/">
    <img src="./public/Logos%20Cursor/CUBE_2D_LIGHT.png" alt="Cursor QR logo" width="88" height="88" />
  </a>
</p>

# Cursor QR

Generador bilingüe para crear códigos QR imprimibles para **referrals de Cursor** y **enlaces personalizados**.

Bilingual generator for printable QR codes for **Cursor referrals** and **custom links**.

**Producción / Production:** [https://qrcursor.vercel.app/](https://qrcursor.vercel.app/)

---

## Español

### Descripción

Cursor QR permite pegar códigos, cargar archivos CSV/XLSX y exportar un PDF A4 listo para imprimir. La aplicación soporta dos tipos de QR:

- **Cursor referral:** el QR apunta al enlace de referral de Cursor y la tarjeta muestra el código.
- **Enlace personalizado:** la entrada puede ser solo el código, una URL completa o una URL sin esquema como `cursor.com/referral?code=CODIGO`.

La experiencia es completamente local en el navegador: no hay backend, base de datos ni almacenamiento de códigos en servidor.

### Funcionalidades

- Selector de tipo de QR: `Cursor referral` o `Enlace personalizado`.
- Entrada manual por texto con separación por espacios, comas, punto y coma o saltos de línea.
- Carga CSV/XLSX con detección automática de columnas relevantes.
- Normalización de enlaces de Cursor:
  - `CODIGO` -> `https://cursor.com/referral?code=CODIGO`
  - `cursor.com/referral?code=CODIGO` -> `https://cursor.com/referral?code=CODIGO`
  - `https://cursor.com/referral?code=CODIGO` -> se usa tal cual.
- Exportación PDF A4 con 9 tarjetas por página.
- Logo central configurable y logo automático según tema.
- Tema claro, oscuro y sistema.
- Interfaz bilingüe: español e inglés.
- Diseño responsivo con tokens de tema compartidos.

### URLs por defecto

| Tipo | URL por defecto |
| --- | --- |
| Cursor referral | `https://cursor.com/referral?code=` |
| Enlace personalizado | `https://cursor.com/referral?code=` |
| Producción | `https://qrcursor.vercel.app/` |

### CSV/XLSX soportado

Para **Cursor referral**, se priorizan columnas como:

```text
codes_promotional, promotional_code, promo_code, code, codes, coupon
```

Para **Enlace personalizado**, se priorizan columnas como:

```text
url, link, redeem_url, redemption_url, target_url, event_url, code, codes
```

Si no hay coincidencias claras, la app usa la primera columna con contenido.

### Instalación

```bash
npm install
```

### Desarrollo local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Validación

```bash
npm run lint
npm run typecheck
npm run build
```

También puedes ejecutar todo con:

```bash
npm run check
```

### Estructura

```text
src/
  app/
    globals.css      # tokens de tema y estilos globales
    layout.tsx       # metadata y layout raíz
    page.tsx         # flujo principal de generación
  components/
    CodeInput.tsx
    IconButton.tsx
    Icons.tsx
    QRCard.tsx
    SettingsModal.tsx
  lib/
    csv.ts           # lectura y selección de columnas CSV/XLSX
    i18n.ts          # textos bilingües
    pdf.ts           # exportación PDF
    qr.ts            # tipos, normalización y render QR
    theme.ts         # tema y logos
public/
  Logos Cursor/
```

### Temas y logos

El botón de tema alterna:

```text
Claro -> Oscuro -> Sistema -> Claro
```

El logo de la app cambia según el tema resuelto:

- `public/Logos Cursor/CUBE_2D_LIGHT.png` para tema claro.
- `public/Logos Cursor/CUBE_2D_DARK.png` para tema oscuro.

El logo central por defecto del QR usa `public/Logos Cursor/CUBE_2D_LIGHT.png`.

Si se carga un logo personalizado, ese logo se usa en la vista previa y en el PDF.

### Despliegue

El sitio de producción está publicado en Vercel:

[https://qrcursor.vercel.app/](https://qrcursor.vercel.app/)

Para desplegar manualmente desde una sesión autenticada:

```bash
npx vercel@latest deploy --prod
```

### Contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md). Antes de abrir un PR o pedir un commit, ejecuta:

```bash
npm run check
```

### Licencia

Apache 2.0. Consulta [LICENSE](./LICENSE).

### Créditos

Creado por [Israel Julio Gomez](https://github.com/israelgo93).

---

## English

### Description

Cursor QR lets you paste codes, upload CSV/XLSX files, and export a print-ready A4 PDF. The app supports two QR types:

- **Cursor referral:** the QR points to the Cursor referral link and the card shows the code.
- **Custom link:** input may be only the code, a full URL, or a scheme-less URL such as `cursor.com/referral?code=CODE`.

All processing happens in the browser. There is no backend, database, or server-side code storage.

### Features

- QR type selector: `Cursor referral` or `Custom link`.
- Manual text input split by spaces, commas, semicolons, or line breaks.
- CSV/XLSX upload with automatic relevant-column detection.
- Cursor link normalization:
  - `CODE` -> `https://cursor.com/referral?code=CODE`
  - `cursor.com/referral?code=CODE` -> `https://cursor.com/referral?code=CODE`
  - `https://cursor.com/referral?code=CODE` -> used as provided.
- A4 PDF export with 9 cards per page.
- Configurable center logo and automatic logo by theme.
- Light, dark, and system theme modes.
- Bilingual UI: Spanish and English.
- Responsive design using shared theme tokens.

### Default URLs

| Type | Default URL |
| --- | --- |
| Cursor referral | `https://cursor.com/referral?code=` |
| Custom link | `https://cursor.com/referral?code=` |
| Production | `https://qrcursor.vercel.app/` |

### Supported CSV/XLSX

For **Cursor referral**, the app prioritizes columns like:

```text
codes_promotional, promotional_code, promo_code, code, codes, coupon
```

For **Custom link**, the app prioritizes columns like:

```text
url, link, redeem_url, redemption_url, target_url, event_url, code, codes
```

If no clear match is found, the app uses the first non-empty column.

### Install

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Validation

```bash
npm run lint
npm run typecheck
npm run build
```

Or run the full check:

```bash
npm run check
```

### Deployment

Production is hosted on Vercel:

[https://qrcursor.vercel.app/](https://qrcursor.vercel.app/)

Manual deployment from an authenticated session:

```bash
npx vercel@latest deploy --prod
```

### Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md). Before opening a PR or requesting a commit, run:

```bash
npm run check
```

### License

Apache 2.0. See [LICENSE](./LICENSE).
