'use client';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { translateSupabaseError } from 'src/utils/supabase/error-messages';

import { setSession, setData } from 'src/slices/auth';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { useAdmin } from 'src/hooks/use-users';
import { getErrorMessage } from 'src/auth/utils';
import { FormHead } from 'src/auth/components/form-head';
import { signInWithPassword } from 'src/auth/context/supabase';
//import { JWT_STORAGE_KEY } from 'src/auth/context/jwt/constant';

// ----------------------------------------------------------------------

export type SignInSchemaType = zod.infer<typeof SignInSchema>;

export const SignInSchema = zod.object({
  email: zod.string().min(1, { message: 'Correo electrónico requerido!' }).email({
    message: 'El correo electrónico debe ser una dirección de correo electrónico válida!',
  }),
  password: zod
    .string()
    .min(1, { message: 'Contraseña requerida!' })
    .min(6, { message: 'La contraseña debe tener al menos 6 caracteres!' }),
});

// ----------------------------------------------------------------------

export function SupabaseSignInView() {
  const router = useRouter();
  const dispatch = useDispatch();

  const showPassword = useBoolean();

  const { checkUserSession } = useAuthContext();
  const adminMutation = useAdmin();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const defaultValues: SignInSchemaType = {
    email: '',
    password: '',
  };

  const methods = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (dataUser) => {
    try {
      const { data, error } = await signInWithPassword({
        email: dataUser.email,
        password: dataUser.password,
      });

      console.log('auth:', data);

      await checkUserSession?.();
      if (error) {
        throw error;
      }
      const user = await adminMutation.mutateAsync(data.user.id);
      const userWithDisplayName = {
        ...data.user,
        displayName: `${user.names} ${user.last_names}`,
      };
      console.log('userWithDisplayName:', userWithDisplayName);
      dispatch(setSession(userWithDisplayName));
      dispatch(setData(user));
      router.refresh();
    } catch (error) {
      console.log(error);
      const feedbackMessage = getErrorMessage(error);
      setErrorMessage(translateSupabaseError(feedbackMessage));
    }
  });

  const renderForm = () => (
    <Box sx={{ gap: 3, display: 'flex', flexDirection: 'column' }}>
      <Field.Text
        name="email"
        label="Correo electrónico"
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <Box sx={{ gap: 1.5, display: 'flex', flexDirection: 'column' }}>
        <Link
          component={RouterLink}
          href={paths.auth.supabase.resetPassword}
          variant="body2"
          color="inherit"
          sx={{ alignSelf: 'flex-end' }}
        >
          ¿Olvidó su contraseña?
        </Link>

        <Field.Text
          name="password"
          label="Contraseña"
          placeholder="6+ caracteres"
          type={showPassword.value ? 'text' : 'password'}
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={showPassword.onToggle}
                    edge="end"
                  >
                    <Iconify
                      icon={showPassword.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Button
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Iniciar sesión..."
      >
        Iniciar sesión
      </Button>
    </Box>
  );

  return (
    <>
      <FormHead
        title="Inicia sesión en tu cuenta"
        description={
          <>
            {`¿No tienes cuenta? `}
            <Link
              component={RouterLink}
              href={paths.auth.supabase.signUp}
              variant="subtitle2"
            >
              Registrate
            </Link>
          </>
        }
        sx={{ textAlign: { xs: 'center', md: 'left' } }}
      />

      {!!errorMessage && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
        >
          {errorMessage}
        </Alert>
      )}

      <Form
        methods={methods}
        onSubmit={onSubmit}
      >
        {renderForm()}
      </Form>
    </>
  );
}
