import dayjs from 'dayjs';
import { z as zod } from 'zod';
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
import CardHeader from '@mui/material/CardHeader';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { useUpdateAdmin, useUserTypes } from 'src/hooks/use-users';
import { UserEditSchema } from 'src/validations/user.validation';
import { getCountries } from 'src/_mock/_countries';
import type { ICountry } from 'src/types/countries';
export type UserEditSchemaType = zod.infer<typeof UserEditSchema>;

// ----------------------------------------------------------------------

interface Props {
  currentUser?: UserEditSchemaType & { id?: string };
}

export function UserEditForm({ currentUser }: Props) {
  const router = useRouter();
  const openUser = useBoolean(true);
  const updateMutation = useUpdateAdmin();
  const user_types = useUserTypes();
  const [countries, setCountries] = useState<ICountry[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const countriesData = await getCountries();

      setCountries(countriesData);
    };

    fetchData();
  }, []);
  const methods = useForm<UserEditSchemaType>({
    resolver: zodResolver(UserEditSchema),
    defaultValues: {
      ...currentUser,
      is_active: currentUser?.is_active ?? true,
    },
  });

  const genderOptions = [
    { id: 1, value: 'M', label: 'Masculino' },
    { id: 2, value: 'F', label: 'Femenino' },
  ];

  const {
    reset,
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const values = watch();
  const countrySelectedId = methods.watch('country_id');
  const selectedCountry = countries.find((c) => c.country_id === countrySelectedId);
  const isEcuador = selectedCountry?.name.toLowerCase() === 'ecuador';

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (!currentUser || !currentUser.id) {
        toast.error('Usuario no válido para actualizar.');
        return;
      }
      const payload = {
        id: currentUser.id,
        dni: data.dni,
        names: data.names,
        last_names: data.last_names,
        phone_number: data.phone_number,
        country_id: data.country_id,
        province_id: data.province_id,
        county_id: data.county_id,
        address: data.address,
        user_type_id: data.user_type_id,
        gender: data.gender ?? 'M',
        is_active: data.is_active,
        birth_date: data.birth_date,
        avatar: '',
      };
      await updateMutation.mutateAsync(payload);
      toast.success('Usuario actualizado correctamente!');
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
                  name="dni"
                  label="Cédula"
                />
                <Field.Phone
                  name="phone_number"
                  label="Celular"
                  defaultCountry="US"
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
                />
                <Field.Switch
                  name="is_active"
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
                />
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
      >
        {'Actualizar'}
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
