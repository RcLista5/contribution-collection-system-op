import type { z as zod } from 'zod';
import type { ICountry } from 'src/types/countries';
import type { IAdminDetails } from 'src/types/users';

import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { TextField } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useAdmin, useUpdateAccount } from 'src/hooks/use-users';

import { fData } from 'src/utils/format-number';

import { setData } from 'src/slices/auth';
import { getCountries } from 'src/_mock/_countries';
import { DashboardContent } from 'src/layouts/dashboard';
import { UserAccountSchema } from 'src/validations/user.validation';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ProfileCover } from './profile-cover';

// ----------------------------------------------------------------------

export type AccountUserSchemaType = zod.infer<typeof UserAccountSchema>;

// ----------------------------------------------------------------------

interface AccountGeneralProps {
  user: IAdminDetails;
}

export function AccountGeneral({ user }: AccountGeneralProps) {
  const [countries, setCountries] = useState<ICountry[]>([]);
  const updateAccountMutation = useUpdateAccount();
  const router = useRouter();
  const dispatch = useDispatch();
  const accountUser = useAdmin();
  useEffect(() => {
    const fetchData = async () => {
      const countriesData = await getCountries();

      setCountries(countriesData);
    };

    fetchData();
  }, []);

  const currentUser: AccountUserSchemaType = {
    names: user?.names ?? '',
    last_names: user?.last_names ?? '',
    phone_number: user?.phone_number ?? '',
    dni: user?.dni ?? '',
    gender: user?.gender ?? '',
    birth_date: user?.birth_date ?? '',
    avatar: '',
    avatarFile: null,
    user_type_id: user?.user_type_id ?? 0,
    country_id: user?.country_id ?? 0,
    province_id: user?.province_id ?? 0,
    county_id: user?.county_id ?? 0,
    address: user?.address ?? '',
    is_active: user?.is_active ?? false,
  };

  const genderOptions = [
    { id: 1, value: 'M', label: 'Masculino' },
    { id: 2, value: 'F', label: 'Femenino' },
  ];

  const methods = useForm<AccountUserSchemaType>({
    mode: 'all',
    resolver: zodResolver(UserAccountSchema),
    values: currentUser,
  });

  const {
    control,
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const values = watch();
  const countrySelectedId = methods.watch('country_id');
  const selectedCountry = countries.find((c) => c.country_id === countrySelectedId);
  const isEcuador = selectedCountry?.name.toLowerCase() === 'ECUADOR';

  const onSubmit = handleSubmit(async (data) => {
    try {
      try {
        if (!user?.id) {
          toast.error('Usuario no válido para actualizar.');
          return;
        }
        const payload = {
          id: user.id,
          dni: data.dni,
          names: data.names,
          last_names: data.last_names,
          avatarFile: data.avatarFile,
          phone_number: data.phone_number,
          country_id: data.country_id,
          province_id: data.province_id,
          county_id: data.county_id,
          address: data.address,
          user_type_id: user.user_type_id,
          gender: data.gender ?? 'M',
          is_active: data.is_active,
          birth_date: data.birth_date,
          avatar: '',
        };
        await updateAccountMutation.mutateAsync(payload);
        const updatedUser = await accountUser.mutateAsync(user.id);
        dispatch(setData(updatedUser));
        toast.success('Usuario actualizado correctamente!');
        reset();
        //router.push(paths.dashboard.users.root);
        // Navegar a una página apropiada según el rol del usuario
        const redirectPath =
          updatedUser?.user_type_name === 'Super Administrador'
            ? paths.dashboard.users.root
            : paths.dashboard.root;

        router.push(redirectPath);
      } catch (error) {
        console.error('Error al guardar usuario:', error);
        toast.error('Ocurrió un error. Intenta nuevamente.');
      }
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Cuenta de usuario"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Cuenta' },
          { name: user?.names + ' ' + user?.last_names },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <Card sx={{ height: 290 }}>
        <ProfileCover
          name={user?.names + ' ' + user?.last_names}
          email={user?.email}
          userType={user?.user_type_name}
          id={user?.id ?? ''}
          avatarUrl={user?.avatar ?? ''}
          coverUrl="/assets/cover.webp"
        />

        <Box
          sx={{
            width: 1,
            bottom: 0,
            zIndex: 9,
            px: { md: 3 },
            display: 'flex',
            position: 'absolute',
            bgcolor: 'background.paper',
            justifyContent: { xs: 'center', md: 'flex-end' },
          }}
        />
      </Card>

      <Form
        methods={methods}
        onSubmit={onSubmit}
      >
        <Grid
          container
          spacing={3}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Card
              sx={{
                pt: 10,
                pb: 5,
                px: 3,
                textAlign: 'center',
              }}
            >
              <Field.UploadAvatar
                name="avatarFile"
                maxSize={3145728}
                helperText={
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 3,
                      mx: 'auto',
                      display: 'block',
                      textAlign: 'center',
                      color: 'text.disabled',
                    }}
                  >
                    Permite *.jpeg, *.jpg, *.png, *.gif
                    <br /> tamaño máximo de {fData(3145728)}
                  </Typography>
                }
              />

              <Field.Switch
                name="is_active"
                labelPlacement="start"
                label="Estado del usuario"
                disabled
                sx={{ mt: 5 }}
              />

              {/* <Button
                variant="soft"
                color="error"
                sx={{ mt: 3 }}
              >
                Eliminar usuario
              </Button> */}
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Card sx={{ p: 3 }}>
              <Box
                sx={{
                  rowGap: 3,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Field.Text
                  name="names"
                  label="nombre"
                />
                <Field.Text
                  name="last_names"
                  label="Apellido"
                />

                <Field.Text
                  name="dni"
                  label="Cédula"
                />

                <Field.Phone
                  name="phone_number"
                  label="Teléfono"
                />
                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Género"
                      select
                      fullWidth
                      error={!!errors.gender}
                      helperText={
                        typeof errors.gender?.message === 'string'
                          ? errors.gender.message
                          : undefined
                      }
                    >
                      {genderOptions.map((option) => (
                        <MenuItem
                          key={option.value}
                          value={option.value}
                        >
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
                <Field.DatePicker
                  name="birth_date"
                  label="Fecha de nacimiento"
                />

                <Field.CountrySelect
                  fullWidth
                  name="country_id"
                  label="País"
                  placeholder="Selecciona un país"
                />

                {isEcuador && (
                  <>
                    <Field.ProvinceSelect
                      fullWidth
                      name="province_id"
                      label="Provincia"
                      country_id={values.country_id!}
                      placeholder="Seleccione una provincia"
                    />
                    <Field.CountySelect
                      fullWidth
                      name="county_id"
                      label="Cantón"
                      province_id={values.province_id!}
                      placeholder="Seleccione un cantón"
                    />
                  </>
                )}

                <Field.Text
                  name="address"
                  label="Dirección"
                />
              </Box>

              <Stack
                spacing={3}
                sx={{ mt: 3, alignItems: 'flex-end' }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                >
                  Actualizar
                </Button>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Form>
    </DashboardContent>
  );
}
