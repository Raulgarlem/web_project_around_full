export function validateText(
  value: string,
  fieldName: string,
  minLength: number,
  maxLength: number,
): string {
  const trimmedValue = value.trim();

  if (!trimmedValue) return `${fieldName} es obligatorio.`;
  if (trimmedValue.length < minLength) {
    return `${fieldName} debe tener al menos ${minLength} caracteres.`;
  }
  if (trimmedValue.length > maxLength) {
    return `${fieldName} debe tener como máximo ${maxLength} caracteres.`;
  }

  return '';
}

export function validateUrl(value: string): string {
  if (!value.trim()) return 'El enlace de la imagen es obligatorio.';

  try {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return 'Introduce una dirección web válida.';
    }
  } catch {
    return 'Introduce una dirección web válida.';
  }

  return '';
}
