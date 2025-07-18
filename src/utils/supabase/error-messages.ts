export const errorMessages: Record<string, string> = {
  'Invalid login credentials': 'Credenciales de inicio de sesión inválidas.',
  'Email not confirmed': 'El correo electrónico no ha sido confirmado.',
  'User already registered': 'El usuario ya está registrado.',
  'User not found': 'Usuario no encontrado.',
  'Token has expired or is invalid': 'El token ha expirado o no es válido.',
  'Email link is invalid or has expired':
    'El enlace de correo electrónico no es válido o ha expirado.',
  'Signup requires a valid password': 'El registro requiere una contraseña válida.',
  'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
  'User already exists': 'El usuario ya existe.',
  'Unable to validate email address': 'No se pudo validar la dirección de correo electrónico.',
  'Missing email or username': 'Falta el correo electrónico o el nombre de usuario.',
  'JWT expired': 'La sesión ha expirado.',
  'Invalid token': 'Token inválido.',
  // Puedes agregar más errores según los vayas encontrando...
};

export function translateSupabaseError(errorMessage: string): string {
  return errorMessages[errorMessage] || 'Ocurrió un error inesperado. Intente nuevamente.';
}
