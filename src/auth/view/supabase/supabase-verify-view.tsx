'use client';

import { paths } from 'src/routes/paths';

import { EmailInboxIcon } from 'src/assets/icons';

import { FormHead } from '../../components/form-head';
import { FormReturnLink } from '../../components/form-return-link';

// ----------------------------------------------------------------------

export function SupabaseVerifyView() {
  return (
    <>
      <FormHead
        icon={<EmailInboxIcon />}
        title="¡Por favor revise su correo electrónico!"
        description={`Le hemos enviado por correo electrónico un link para recupera la contraseña. \nIngrese la nueva contraseña para acceder al sistema SIRA.`}
      />

      <FormReturnLink
        href={paths.auth.supabase.signIn}
        sx={{ mt: 0 }}
      />
    </>
  );
}
