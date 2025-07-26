'use client';

import { paths } from 'src/routes/paths';

import { EmailInboxIcon } from 'src/assets/icons';

import { FormHead } from '../../components/form-head';
import { FormReturnLink } from '../../components/form-return-link';

// ----------------------------------------------------------------------

export function SupabaseVerifyEmailView() {
  return (
    <>
      <FormHead
        icon={<EmailInboxIcon />}
        title="¡Cuenta verificada con éxito!"
        description={`Hola, tu cuenta ha sido verificada correctamente.
        Puedes acceder a la aplicación aquí:`}
      />

      <FormReturnLink
        href={paths.auth.supabase.signIn}
        sx={{ mt: 0 }}
      />
    </>
  );
}
