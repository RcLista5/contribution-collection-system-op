'use client';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useAdmin } from 'src/hooks/use-users';

import { NewPasswordIcon } from 'src/assets/icons';
import { setData, setSession } from 'src/slices/auth';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';

import { getErrorMessage } from '../../utils';
import { FormHead } from '../../components/form-head';
import { updatePassword } from '../../context/supabase';

// ----------------------------------------------------------------------

export type UpdatePasswordSchemaType = zod.infer<typeof UpdatePasswordSchema>;

export const UpdatePasswordSchema = zod
  .object({
    password: zod
      .string()
      .min(1, { message: 'Contraseña requerida!' })
      .min(6, { message: '¡La contraseña debe tener al menos 6 caracteres!' }),
    confirmPassword: zod.string().min(1, { message: 'Confirmación de contraseña requerida!' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: '¡Las contraseñas no coinciden!',
    path: ['confirmPassword'],
  });

// ----------------------------------------------------------------------

export function SupabaseUpdatePasswordView() {
  const { checkUserSession } = useAuthContext();
  const dispatch = useDispatch();
  const router = useRouter();
  const adminMutation = useAdmin();
  const showPassword = useBoolean();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const defaultValues: UpdatePasswordSchemaType = {
    password: '',
    confirmPassword: '',
  };

  const methods = useForm<UpdatePasswordSchemaType>({
    resolver: zodResolver(UpdatePasswordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (dataUser) => {
    try {
      const { data, error } = await updatePassword({ password: dataUser.password });
      const user = await adminMutation.mutateAsync(data.user!.id);
      const userWithDisplayName = {
        ...data.user,
        displayName: `${user.names} ${user.last_names}`,
        role: [user.user_type_name],
      };
      await checkUserSession?.();
      if (error) {
        throw error;
      }
      console.log('userWithDisplayName1:', userWithDisplayName);
      dispatch(setSession(userWithDisplayName));
      dispatch(setData(user));
      router.push(paths.dashboard.root);
    } catch (error) {
      console.error(error);
      const feedbackMessage = getErrorMessage(error);
      setErrorMessage(feedbackMessage);
    }
  });

  const renderForm = () => (
    <Box sx={{ gap: 3, display: 'flex', flexDirection: 'column' }}>
      <Field.Text
        name="password"
        label="Contraseña"
        placeholder="6+ characters"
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
                  <Iconify icon={showPassword.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Field.Text
        name="confirmPassword"
        label="Confirmar contraseña"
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
                  <Iconify icon={showPassword.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Button
        fullWidth
        type="submit"
        size="large"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Actualizando contraseña..."
      >
        Actualizar contraseña
      </Button>
    </Box>
  );

  return (
    <>
      <FormHead
        icon={<NewPasswordIcon />}
        title="Actualizar contraseña"
        description="Permiten el acceso al sistema SIRA utilizando la nueva contraseña"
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
