export const REGEX_TEXT_ONLY = /^[a-zA-ZÁÉÍÓÚáéíóúÜüÑñ\- ]+$/;
// Solo texto, tildes, espacios y guiones (para títulos, nombres, etc.)

export const REGEX_TEXT_WITH_SYMBOLS = /^[a-zA-ZÁÉÍÓÚáéíóúÜüÑñ0-9 ,.;_\-\n]+$/;
// Texto + números + símbolos básicos (para descripciones, observaciones, etc.)

export const REGEX_TEXT_WITH_SYMBOLS_ADDRESS = /^[a-zA-ZÁÉÍÓÚáéíóúÜüÑñ0-9 ,.;_\-\/\n]+$/;

export const REGEX_BASE64_IMAGE = /^data:image\/[a-z]+;base64,/;
// Para validar imágenes en base64

export const REGEX_TEXT_ONLY_NUMBERS = /^\d+$/;
