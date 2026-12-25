// SVG-заглушка через Data URI — используется при отсутствии или ошибке загрузки изображения.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240"><rect width="320" height="240" fill="#e8ecf3"/><g fill="none" stroke="#9aa3b5" stroke-width="6"><rect x="110" y="70" width="100" height="100" rx="12"/><circle cx="160" cy="120" r="22"/></g></svg>`;

export const PLACEHOLDER_IMAGE = `data:image/svg+xml,${encodeURIComponent(svg)}`;
