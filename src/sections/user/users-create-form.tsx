import type { z as zod } from 'zod';
import type { ICountry } from 'src/types/countries';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { useBoolean } from 'minimal-shared/hooks';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Collapse from '@mui/material/Collapse';
import TextField from '@mui/material/TextField';
import SaveIcon from '@mui/icons-material/Save';
import CardHeader from '@mui/material/CardHeader';
import { IconButton, InputAdornment } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useUserTypes, useRegisterAdmin } from 'src/hooks/use-users';

import { getCountries } from 'src/_mock/_countries';
import { UserCreateSchema } from 'src/validations/user.validation';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

export type UserCreateSchemaType = zod.infer<typeof UserCreateSchema> & { is_active: boolean };

// ----------------------------------------------------------------------

export function UserCreateForm() {
  const router = useRouter();
  const openUser = useBoolean(true);
  const showPassword = useBoolean();
  const createMutation = useRegisterAdmin();
  const user_types = useUserTypes();

  const [countries, setCountries] = useState<ICountry[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const countriesData = await getCountries();

      setCountries(countriesData);
    };

    fetchData();
  }, []);

  const defaultValues: UserCreateSchemaType = {
    email: '',
    password: '',
    dni: '',
    names: '',
    last_names: '',
    phone_number: '',
    country_id: 0,
    province_id: 0,
    county_id: 0,
    address: '',
    user_type_id: 0,
    gender: 'M',
    birth_date: '',
    is_active: true,
  };

  const methods = useForm<UserCreateSchemaType>({
    resolver: zodResolver(UserCreateSchema),
    defaultValues,
  });

  const countrySelectedId = methods.watch('country_id');
  const selectedCountry = countries.find((c) => c.country_id === countrySelectedId);
  const isEcuador = selectedCountry?.name.toLowerCase() === 'ecuador';

  const genderOptions = [
    { id: 1, value: 'M', label: 'Masculino' },
    { id: 2, value: 'F', label: 'Femenino' },
  ];

  const {
    reset,
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const values = watch();
  const onSubmit = handleSubmit(async (data) => {
    try {
      await createMutation.mutateAsync({
        email: data.email,
        password: data.password,
        adminData: {
          id: '',
          dni: data.dni,
          names: data.names,
          last_names: data.last_names,
          phone_number: data.phone_number,
          country_id: data.country_id,
          province_id: data.province_id,
          county_id: data.county_id,
          address: data.address,
          user_type_id: data.user_type_id,
          gender: data.gender,
          is_active: true,
          birth_date: data.birth_date,
        },
      });
      reset();
      router.push(paths.dashboard.users.root);
    } catch (error) {
      console.error('Error al guardar usuario:', error);
      toast.error('Ocurrió un error. Intenta nuevamente.');
    }
  });

  const renderUser = () => (
    <Card>
      <CardHeader
        title="Datos del usuario"
        sx={{ mb: 3 }}
      />
      <Collapse in={openUser.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Field.Text
                  name="names"
                  label="Nombres"
                />
                <Field.Text
                  name="last_names"
                  label="Apellidos"
                />
                <Field.Text
                  name="email"
                  label="Correo electrónico"
                />
                <Field.Text
                  name="password"
                  label="Contraseña"
                  type={showPassword.value ? 'text' : 'password'}
                  slotProps={{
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
                <Field.Text
                  name="dni"
                  label="Cédula"
                />

                <Field.Phone
                  name="phone_number"
                  label="Celular"
                  defaultCountry="EC"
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
                <Field.Select
                  name="user_type_id"
                  label="Tipo de usuario"
                >
                  {user_types.data ? (
                    user_types.data.map((option) => (
                      <MenuItem
                        key={option.id}
                        value={option.id}
                      >
                        {option.description}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>Cargando...</MenuItem>
                  )}
                </Field.Select>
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
                  format="DD/MM/YYYY"
                  maxDate={dayjs()}
                />
                {/* <Field.Switch
                  name="isActive"
                  labelPlacement="start"
                  label={
                    <>
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 0.5 }}
                      >
                        Usuario activo
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary' }}
                      >
                        El usuario podrá iniciar sesión y realizar acciones en el sistema.
                      </Typography>
                    </>
                  }
                  sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
                /> */}
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );

  const renderActions = () => (
    <Box
      sx={{
        gap: 3,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
      }}
    >
      <Button
        sx={{ ml: 'auto' }}
        type="submit"
        variant="contained"
        size="large"
        disabled={isSubmitting}
        startIcon={<SaveIcon />}
      >
        Guardar
      </Button>
    </Box>
  );

  return (
    <Form
      methods={methods}
      onSubmit={onSubmit}
    >
      <Stack
        spacing={{ xs: 2, md: 4 }}
        sx={{ mx: 'auto' }}
      >
        {renderUser()}
        {renderActions()}
      </Stack>
    </Form>
  );
}
