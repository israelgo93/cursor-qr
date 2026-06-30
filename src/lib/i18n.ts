export type Language = "es" | "en";

export const LANGUAGE_STORAGE_KEY = "codexqr-language";

export function isLanguage(value: string | null): value is Language {
  return value === "es" || value === "en";
}

export const translations = {
  es: {
    appName: "Cursor QR",
    navLogoAlt: "Logo de Cursor QR",
    qrTypeLabel: "Tipo de QR",
    qrTypeApiCredits: "Cursor referral",
    qrTypeChatGpt: "Enlace personalizado",
    headlineApiCredits: "Generador de QR para códigos de referral de Cursor",
    headlineChatGpt: "Generador de QR para enlaces personalizados",
    descriptionApiCredits:
      "Pega códigos de Cursor o sube un CSV/XLSX y exporta un PDF A4 limpio, listo para imprimir.",
    descriptionChatGpt:
      "Pega códigos o enlaces completos, o sube un CSV/XLSX mixto, y genera QR listos para imprimir.",
    pasteCodes: "Pegar códigos",
    uploadCsv: "Subir CSV/XLSX",
    pastePlaceholderApiCredits:
      "XWRSNBFFJSMQ\nhttps://cursor.com/referral?code=XWRSNBFFJSMQ\n...",
    pastePlaceholderChatGpt:
      "XWRSNBFFJSMQ\nhttps://cursor.com/referral?code=XWRSNBFFJSMQ\nexample.com/redeem/CODIGO-OTRO\n...",
    detectedApiCredits_one: "1 código detectado",
    detectedApiCredits_other: "{count} códigos detectados",
    detectedChatGpt_one: "1 enlace o código detectado",
    detectedChatGpt_other: "{count} enlaces o códigos detectados",
    separatorHintApiCredits: "Separa por comas, espacios o saltos de línea",
    separatorHintChatGpt:
      "Puedes pegar códigos, enlaces completos o una mezcla de ambos",
    generateQr: "Generar QR",
    pasteErrorApiCredits: "Pega al menos un código de Cursor.",
    pasteErrorChatGpt: "Pega al menos un código o enlace.",
    csvEmptyErrorApiCredits: "No se encontraron códigos en el archivo.",
    csvEmptyErrorChatGpt: "No se encontraron códigos o enlaces en el archivo.",
    csvReadError: "No se pudo leer el archivo.",
    dropCsv: "Arrastra un CSV/XLSX o haz clic para seleccionar",
    csvColumnHintApiCredits: "Se detectará automáticamente una columna como",
    csvColumnHintChatGpt: "Se detectará automáticamente una columna como",
    settingsTitle: "Personalización",
    settingsDescriptionApiCredits:
      "Cambia la URL de canje y el logo solo si tu evento lo necesita.",
    settingsDescriptionChatGpt:
      "Cambia la base del enlace y el logo solo si tu evento lo necesita.",
    redeemUrlApiCredits: "URL de canje",
    redeemUrlChatGpt: "URL base del enlace",
    redeemUrlPlaceholderApiCredits:
      "https://cursor.com/referral?code=",
    redeemUrlPlaceholderChatGpt:
      "https://cursor.com/referral?code= o https://example.com/redeem?code=",
    centerLogo: "Logo central",
    selectedLogo: "Logo seleccionado",
    defaultLogoName: "Logo de Cursor por defecto",
    restoreDefaults: "Restaurar valores por defecto",
    close: "Cerrar",
    openSettings: "Abrir configuración",
    changeTheme: "Cambiar tema",
    themeLight: "Tema claro",
    themeDark: "Tema oscuro",
    themeSystem: "Tema del sistema",
    changeLanguage: "Cambiar idioma",
    preview: "Vista previa",
    previewMetaApiCredits:
      "{items} código{itemsPlural} · {pages} página{pagesPlural} · 9 por página",
    previewMetaChatGpt:
      "{items} enlace{itemsPlural} · {pages} página{pagesPlural} · 9 por página",
    footerLabel: "Pie de página opcional",
    footerPlaceholder: "Ej: Referral provisto por Cursor",
    generating: "Generando... {progress}%",
    downloadPdf: "Descargar PDF",
    qrAlt: "Código QR para {code}",
    creditsPrefix: "Creado por",
    creatorName: "Israel Gómez",
    creditsSuffix: "Cursor QR",
    githubProfile: "Repositorio de codigo de Cursor QR",
  },
  en: {
    appName: "Cursor QR",
    navLogoAlt: "Cursor QR logo",
    qrTypeLabel: "QR type",
    qrTypeApiCredits: "Cursor referral",
    qrTypeChatGpt: "Custom link",
    headlineApiCredits: "QR generator for Cursor referral codes",
    headlineChatGpt: "QR generator for custom links",
    descriptionApiCredits:
      "Paste Cursor codes or upload a CSV/XLSX and export a clean, print-ready A4 PDF.",
    descriptionChatGpt:
      "Paste codes or full links, or upload a mixed CSV/XLSX, and generate print-ready QR codes.",
    pasteCodes: "Paste codes",
    uploadCsv: "Upload CSV/XLSX",
    pastePlaceholderApiCredits:
      "XWRSNBFFJSMQ\nhttps://cursor.com/referral?code=XWRSNBFFJSMQ\n...",
    pastePlaceholderChatGpt:
      "XWRSNBFFJSMQ\nhttps://cursor.com/referral?code=XWRSNBFFJSMQ\nexample.com/redeem/ANOTHER-CODE\n...",
    detectedApiCredits_one: "1 code detected",
    detectedApiCredits_other: "{count} codes detected",
    detectedChatGpt_one: "1 link or code detected",
    detectedChatGpt_other: "{count} links or codes detected",
    separatorHintApiCredits: "Separate with commas, spaces, or line breaks",
    separatorHintChatGpt:
      "You can paste codes, full links, or a mix of both",
    generateQr: "Generate QR",
    pasteErrorApiCredits: "Paste at least one Cursor code.",
    pasteErrorChatGpt: "Paste at least one code or link.",
    csvEmptyErrorApiCredits: "No codes were found in the file.",
    csvEmptyErrorChatGpt: "No codes or links were found in the file.",
    csvReadError: "The file could not be read.",
    dropCsv: "Drag a CSV/XLSX or click to select one",
    csvColumnHintApiCredits: "A column like this will be detected automatically",
    csvColumnHintChatGpt: "A column like this will be detected automatically",
    settingsTitle: "Customization",
    settingsDescriptionApiCredits:
      "Change the redemption URL and logo only when your event needs it.",
    settingsDescriptionChatGpt:
      "Change the link base and logo only when your event needs it.",
    redeemUrlApiCredits: "Redemption URL",
    redeemUrlChatGpt: "Link base URL",
    redeemUrlPlaceholderApiCredits:
      "https://cursor.com/referral?code=",
    redeemUrlPlaceholderChatGpt:
      "https://cursor.com/referral?code= or https://example.com/redeem?code=",
    centerLogo: "Center logo",
    selectedLogo: "Selected logo",
    defaultLogoName: "Default Cursor logo",
    restoreDefaults: "Restore defaults",
    close: "Close",
    openSettings: "Open settings",
    changeTheme: "Change theme",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    themeSystem: "System theme",
    changeLanguage: "Change language",
    preview: "Preview",
    previewMetaApiCredits:
      "{items} code{itemsPlural} · {pages} page{pagesPlural} · 9 per page",
    previewMetaChatGpt:
      "{items} link{itemsPlural} · {pages} page{pagesPlural} · 9 per page",
    footerLabel: "Optional footer",
    footerPlaceholder: "Example: Referral provided by Cursor",
    generating: "Generating... {progress}%",
    downloadPdf: "Download PDF",
    qrAlt: "QR code for {code}",
    creditsPrefix: "Created by",
    creatorName: "Israel Gomez",
    creditsSuffix: "Cursor QR",
    githubProfile: "Cursor QR source code repository",
  },
} as const;

export type Dictionary = (typeof translations)[Language];

export function formatMessage(
  template: string,
  values: Record<string, string | number>
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? "")
  );
}
