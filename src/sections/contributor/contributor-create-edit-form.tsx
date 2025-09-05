import type { ICatalogs } from 'src/types/catalog';
import type { ICountry } from 'src/types/countries';
import type { IContributorItem } from 'src/types/contributor';

import dayjs from 'dayjs';
import { z as zod } from 'zod';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { parseISO, differenceInYears } from 'date-fns';
import { useState, useEffect, useCallback } from 'react';
import { isValidPhoneNumber, isPossiblePhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import MenuItem from '@mui/material/MenuItem';
import SaveIcon from '@mui/icons-material/Save';
import TextField from '@mui/material/TextField';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import {
  useCreateContributor,
  useUpdateContributor,
  useValidateUniqueContributorDni,
} from 'src/hooks/use-cotributors';

import { fData } from 'src/utils/format-number';

import { getCountries } from 'src/_mock/_countries';
import { isValidEcuadorianID } from 'src/validations/utils';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { Upload } from 'src/components/upload';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import { useMockedUser } from 'src/auth/hooks';

// ----------------------------------------------------------------------

type Props = {
  currentContributor?: IContributorItem;
};

export function ContributorCreateEditForm({ currentContributor }: Props) {
  const router = useRouter();
  const { user } = useMockedUser();
  const openPersonal = useBoolean(true);
  const openAffiliation = useBoolean(true);
  const openInstitution = useBoolean(true);
  const openBirth = useBoolean(true);
  const openResidence = useBoolean(true);
  const openContact = useBoolean(true);
  const openObservation = useBoolean(true);
  type ContributorCreateSchemaType = zod.infer<typeof ContributorCreateSchema>;

  const [countries, setCountries] = useState<ICountry[]>([]);
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);

  const createMutation = useCreateContributor();
  const updateMutation = useUpdateContributor();

  useEffect(() => {
    const fetchData = async () => {
      const countriesData = await getCountries();
      const catalogsData = await getCatalogByParents([
        'TIPO_APORTANTE',
        'EMPRESA_INSTITUCION',
        'CARGOS',
      ]);

      setCountries(countriesData);
      setCatalogs(catalogsData);
    };

    fetchData();
  }, []);

  const OPTIONS_TYPE_AFFILIATION =
    catalogs.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTANTE')?.catalogs ?? [];
  const OPTIONS_INSTITUTIONS =
    catalogs.find((item) => item.parent_activity_mnemonic == 'EMPRESA_INSTITUCION')?.catalogs ?? [];
  const OPTIONS_ROLES =
    catalogs.find((item) => item.parent_activity_mnemonic == 'CARGOS')?.catalogs ?? [];
  const ContributorCreateSchema = zod
    .object({
      contributor_id: zod.number().nullable(),
      contributor_number: zod.string(),
      photo: zod
        .any()
        .refine((file) => !file || file instanceof File, {
          message: 'Foto requerida!',
        })
        .optional(),
      contributor_dni: zod
        .string({
          required_error: 'DNI del aportante requerido!',
          invalid_type_error: ' DNI del aportante debe ser una cadena de texto',
        })
        .min(1, { message: 'DNI del aportante requerido!' })
        .regex(/^\d{10}$/, {
          message: 'El DNI del aportante debe tener exactamente 10 dígitos numéricos',
        })
        .refine(isValidEcuadorianID, {
          message: 'Cédula inválida',
        }),
      first_name: zod
        .string()
        .nonempty('Primer nombre requerido')
        .max(25, { message: 'Máximo 25 caracteres' }),
      middle_name: zod.string().max(25, { message: 'Máximo 25 caracteres' }).optional(),
      last_name: zod
        .string()
        .min(1, { message: 'Primer apellido requerido!' })
        .max(25, { message: 'Máximo 25 caracteres' }),
      second_last_name: zod.string().max(25, { message: 'Máximo 25 caracteres' }).optional(),
      contributor_type_id: schemaHelper.nullableInput(
        zod.number().min(1, { message: 'Tipo de aportante requerido!' }),
        {
          message: 'Tipo de aportante requerido!',
        }
      ),
      affiliation_date: schemaHelper.date({
        message: { required: 'Fecha de registro requerida!' },
      }),
      institution_id: schemaHelper.nullableInput(
        zod.number().min(1, { message: 'Tipo de institución requerida!' }),
        {
          message: 'Tipo de institución requerida!',
        }
      ),
      role_id: schemaHelper.nullableInput(
        zod.number().min(1, { message: 'Tipo de rol requerido!' }),
        {
          message: 'Tipo de rol requerido!',
        }
      ),
      birth_date: zod
        .string()
        .nonempty('Fecha de nacimiento requerida!')
        .refine(
          (value) => {
            const birthDate = parseISO(value);
            return differenceInYears(new Date(), birthDate) >= 18;
          },
          {
            message: 'Debe ser mayor de edad (mínimo 18 años)',
          }
        ),
      residence_country_id: zod.number().gt(0, 'País de residencia requerido!'),
      residence_province_id: zod.number().optional(),
      residence_county_id: zod.number().optional(),
      birth_country_id: zod.number().gt(0, 'País de nacimiento requerido!'),
      birth_province_id: zod.number().optional(),
      birth_county_id: zod.number().optional(),

      address: zod
        .string()
        .min(1, { message: 'Dirección requerida!' })
        .max(250, { message: 'Máximo 250 caracteres' }),
      phone_number: zod
        .string()
        .optional()
        .transform((value) => value?.replace(/\D/g, ''))
        .refine((val) => val === '' || isPossiblePhoneNumber(val!, 'EC'), {
          message: 'Número de teléfono inválido!',
        }),

      mobile_number: schemaHelper.phoneNumber({
        isValid: isValidPhoneNumber,
        message: {
          required: 'Número de celular requerido!',
          invalid_type: 'Número de celular inválido!',
        },
      }),
      email: zod
        .string()
        .min(1, { message: 'Correo electrónico requerido!' })
        .max(50, { message: 'Máximo 50 caracteres' })
        .email({ message: 'Correo electrónico debe ser válido!' }),
      user_id: zod.string().min(1, { message: 'Usuario requerido!' }),
      created_at: zod.string().optional(),
      updated_at: zod.string().optional(),
      contributor_copy_dni: schemaHelper.file({ message: 'Copia de cédula requerida!' }),
      observation: zod.string().max(250, { message: 'Máximo 250 caracteres' }).optional(),
    })
    .superRefine((values, ctx) => {
      const selectedCountryResidence = countries.find(
        (c) => c.country_id === values.residence_country_id
      );
      const isEcuadorResidence = selectedCountryResidence?.name === 'ECUADOR';
      if (isEcuadorResidence) {
        if (!values.residence_province_id || values.residence_province_id <= 0) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: 'Provincia de residencia requerida!',
            path: ['residence_province_id'],
          });
        }

        if (!values.residence_county_id || values.residence_county_id <= 0) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: 'Cantón de residencia requerido!',
            path: ['residence_county_id'],
          });
        }
      }
      const birthCountry = countries.find((c) => c.country_id === values.birth_country_id);
      const isEcuadorBirth = birthCountry?.name === 'ECUADOR';
      if (isEcuadorBirth) {
        if (!values.birth_province_id || values.birth_province_id <= 0) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            path: ['birth_province_id'],
            message: 'Provincia de nacimiento requerida!',
          });
        }
        if (!values.birth_county_id || values.birth_county_id <= 0) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            path: ['birth_county_id'],
            message: 'Cantón de nacimiento requerido!',
          });
        }
      }
    });
  const defaultValues: ContributorCreateSchemaType = {
    contributor_id: null,
    contributor_number: '',
    contributor_dni: '',
    photo: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    second_last_name: '',
    contributor_type_id: null,
    affiliation_date: '',
    institution_id: null,
    role_id: null,
    birth_date: '',
    birth_country_id: 0,
    birth_province_id: 0,
    birth_county_id: 0,
    residence_country_id: 0,
    residence_province_id: 0,
    residence_county_id: 0,
    address: '',
    phone_number: '',
    mobile_number: '',
    email: '',
    user_id: user?.id || '',
    contributor_copy_dni: '',
    created_at: '',
    updated_at: '',
  };

  const methods = useForm<ContributorCreateSchemaType>({
    resolver: zodResolver(ContributorCreateSchema),
    defaultValues,
    values: currentContributor,
  });

  const {
    reset,
    watch,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = methods;

  const values = watch();
  const handleDropSingleFile = useCallback(
    (acceptedFiles: File[], onChange: (value: File) => void) => {
      const uploadedFile = acceptedFiles[0];
      onChange(uploadedFile);
    },
    []
  );
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const firstError =
        errors.photo?.message ||
        errors.contributor_dni?.message ||
        errors.first_name?.message ||
        errors.last_name?.message ||
        errors.contributor_type_id?.message ||
        errors.affiliation_date?.message ||
        errors.institution_id?.message ||
        errors.role_id?.message ||
        errors.birth_date?.message ||
        errors.birth_country_id?.message ||
        errors.birth_province_id?.message ||
        errors.birth_county_id?.message ||
        errors.residence_country_id?.message ||
        errors.residence_province_id?.message ||
        errors.residence_county_id?.message ||
        errors.address?.message ||
        errors.phone_number?.message ||
        errors.mobile_number?.message ||
        errors.email?.message ||
        errors.contributor_copy_dni?.message ||
        errors.user_id?.message;

      if (firstError) {
        toast.error(String(firstError));
      }
    }
  }, [errors]);

  const selectedCountryResidence = countries.find(
    (c) => c.country_id === values.residence_country_id
  );
  const isEcuadorResidence = selectedCountryResidence?.name === 'ECUADOR';
  const selectedCountryBirth = countries.find((c) => c.country_id === values.birth_country_id);
  const isEcuadorBirth = selectedCountryBirth?.name === 'ECUADOR';
  const dni = watch('contributor_dni');
  const shouldFetch = dni?.length === 10;
  const { data: isUnique } = useValidateUniqueContributorDni(shouldFetch ? dni : '');

  const onSubmit = handleSubmit(async (data) => {
    const { contributor_id, ...restData } = data;
    const updatedData = contributor_id != null ? { ...restData, contributor_id } : { ...restData };
    const contributor_dni = updatedData.contributor_dni;
    try {
      if (contributor_id) {
        if (currentContributor && currentContributor.contributor_dni !== contributor_dni) {
          if (!isUnique) {
            toast.error('Ya existe un aportante con este DNI.');
            return;
          }
        }
        await updateMutation.mutateAsync(updatedData as IContributorItem);
      } else {
        if (!isUnique) {
          toast.error('Ya existe un aportante con este DNI.');
          return;
        }
        await createMutation.mutateAsync(updatedData as IContributorItem);
      }
      reset();
      toast.success(
        data.contributor_id
          ? 'Aportante actualizado exitosamente!'
          : 'Aportante creado exitosamente!'
      );
      router.push(paths.dashboard.contributor.root);
    } catch (error) {
      console.error(error);
    }
  });

  const renderCollapseButton = (value: boolean, onToggle: () => void) => (
    <IconButton onClick={onToggle}>
      <Iconify icon={value ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'} />
    </IconButton>
  );

  const renderPersonal = () => (
    <Card>
      <CardHeader
        title="Datos personales"
        action={renderCollapseButton(openPersonal.value, openPersonal.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openPersonal.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ pt: 3, pb: 3, px: 3 }}>
                <Box sx={{ mb: 3 }}>
                  <Field.UploadAvatar
                    name="photo"
                    maxSize={1 * 1024 * 1024}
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
                        Permitido *.jpeg, *.jpg, *.png, *.gif
                        <br /> Tamaño máximo de {fData(1 * 1024 * 1024)}
                      </Typography>
                    }
                  />
                </Box>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Grid
                size={{ xs: 12, md: 12 }}
                pb={2}
              >
                <Box
                  sx={{
                    rowGap: 2,
                    columnGap: 2,
                    display: 'grid',
                    gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                  }}
                >
                  <Field.Text
                    name="contributor_dni"
                    label="DNI del aportante"
                  />
                </Box>
              </Grid>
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
                    name="first_name"
                    label="Primer nombre"
                  />
                  <Field.Text
                    name="middle_name"
                    label="Segundo nombre (opcional)"
                  />
                  <Field.Text
                    name="last_name"
                    label="Primer apellido"
                  />
                  <Field.Text
                    name="second_last_name"
                    label="Segundo apellido (opcional)"
                  />
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderAffiliation = () => (
    <Card>
      <CardHeader
        title="Datos adherencia"
        action={renderCollapseButton(openAffiliation.value, openAffiliation.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openAffiliation.value}>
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
                <Field.Select
                  name="contributor_type_id"
                  label="Tipo de aportante"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_TYPE_AFFILIATION.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.DatePicker
                  label="Fecha de registro"
                  name="affiliation_date"
                  maxDate={dayjs()}
                  format="DD/MM/YYYY"
                />
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderInstitution = () => (
    <Card>
      <CardHeader
        title="Datos de la institución"
        action={renderCollapseButton(openInstitution.value, openInstitution.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openInstitution.value}>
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
                <Field.Select
                  name="institution_id"
                  label="Institución"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_INSTITUTIONS.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Controller
                  name="role_id"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Autocomplete
                      {...field}
                      options={OPTIONS_ROLES}
                      getOptionLabel={(option) => option?.activity_name || ''}
                      isOptionEqualToValue={(option, value) =>
                        option.catalog_id === value?.catalog_id
                      }
                      onChange={(_, newValue) => field.onChange(newValue?.catalog_id || null)}
                      value={
                        OPTIONS_ROLES.find((option) => option.catalog_id === field.value) || null
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Cargo"
                          placeholder="Buscar cargo..."
                          error={!!fieldState.error}
                          helperText={fieldState.error?.message}
                        />
                      )}
                      renderOption={(props, option) => (
                        <Box
                          component="li"
                          {...props}
                          key={option.catalog_id}
                        >
                          {option.activity_name}
                        </Box>
                      )}
                      filterOptions={(options, { inputValue }) =>
                        options.filter((option) =>
                          option.activity_name.toLowerCase().includes(inputValue.toLowerCase())
                        )
                      }
                      noOptionsText="No se encontraron cargos"
                      clearOnBlur
                      selectOnFocus
                      handleHomeEndKeys
                    />
                  )}
                />
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderBirth = () => (
    <Card>
      <CardHeader
        title="Datos de nacimiento "
        action={renderCollapseButton(openBirth.value, openBirth.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openBirth.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={3}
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
                <Field.DatePicker
                  name="birth_date"
                  label="Fecha de nacimiento"
                  format="DD/MM/YYYY"
                />
                <Field.CountrySelect
                  key={values.birth_country_id}
                  fullWidth
                  name="birth_country_id"
                  label="País de nacimiento"
                  placeholder="Seleccione un país"
                />
                {isEcuadorBirth && (
                  <>
                    <Field.ProvinceSelect
                      fullWidth
                      name="birth_province_id"
                      label="Provincia de nacimiento"
                      country_id={values.birth_country_id!}
                      placeholder="Seleccione una provincia"
                    />
                    <Field.CountySelect
                      fullWidth
                      name="birth_county_id"
                      label="Cantón de nacimiento"
                      province_id={values.birth_province_id!}
                      placeholder="Seleccione un cantón"
                    />
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderResidence = () => (
    <Card>
      <CardHeader
        title="Datos de residencia "
        action={renderCollapseButton(openResidence.value, openResidence.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openResidence.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={3}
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
                <Field.CountrySelect
                  key={values.residence_country_id}
                  fullWidth
                  name="residence_country_id"
                  label="País de residencia"
                  placeholder="Seleccione un país"
                />
                {isEcuadorResidence && (
                  <>
                    <Field.ProvinceSelect
                      fullWidth
                      name="residence_province_id"
                      label="Provincia de residencia"
                      country_id={values.residence_country_id!}
                      placeholder="Seleccione una provincia"
                    />
                    <Field.CountySelect
                      fullWidth
                      name="residence_county_id"
                      label="Cantón de residencia"
                      province_id={values.residence_province_id!}
                      placeholder="Seleccione un cantón"
                    />
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderContact = () => (
    <Card>
      <CardHeader
        title="Datos de contacto"
        action={renderCollapseButton(openContact.value, openContact.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openContact.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={3}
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
                  name="address"
                  label="Dirección"
                />

                <Field.InputMask
                  name="phone_number"
                  label="Número de teléfono (opcional)"
                  mask="(00) 000-0000"
                  lazy
                  placeholderChar=" "
                />
                <Field.Phone
                  name="mobile_number"
                  label="Número de celular"
                  placeholder="Número de celular"
                  defaultCountry="EC"
                />
                <Field.Text
                  name="email"
                  label="Correo eléctronico"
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
        loading={isSubmitting}
        startIcon={<SaveIcon />}
      >
        {!currentContributor ? 'Guardar' : 'Actualizar'}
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
        {renderPersonal()}
        {renderAffiliation()}
        {renderInstitution()}
        {renderBirth()}
        {renderResidence()}
        {renderContact()}
        <Card>
          <CardHeader
            title="Observaciones"
            action={renderCollapseButton(openObservation.value, openObservation.onToggle)}
            sx={{ mb: 3 }}
          />

          <Collapse in={openObservation.value}>
            <Divider />
            <Card sx={{ p: 3 }}>
              <Grid
                container
                spacing={3}
              >
                <Grid size={{ xs: 12, md: 12 }}>
                  <Field.Text
                    name="observation"
                    multiline
                    rows={4}
                    label="Observaciones"
                  />
                </Grid>
              </Grid>
            </Card>
          </Collapse>
        </Card>

        <Grid size={{ xs: 12, md: 12 }}>
          <Box
            sx={{
              rowGap: 1,
              columnGap: 1,
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(1, 1fr)' },
            }}
          >
            <Stack
              border={1}
              borderColor="#E5E7EB"
              borderRadius={1}
            >
              <Typography
                color="#637381"
                variant="subtitle2"
                padding={2}
              >
                Copia de cédula
              </Typography>

              <Controller
                name="contributor_copy_dni"
                control={control}
                render={({ field, fieldState }) => (
                  <Upload
                    value={field.value}
                    onDrop={(acceptedFiles) => handleDropSingleFile(acceptedFiles, field.onChange)}
                    onDelete={() => {
                      field.onChange(null);
                    }}
                    maxSize={1 * 1024 * 1024}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    validator={(uploadedFile) => {
                      const allowedTypes = ['application/pdf'];
                      if (!allowedTypes.includes(uploadedFile.type)) {
                        return {
                          code: 'file-invalid-type',
                          message: 'Tipo de archivo no permitido. Solo PDF.',
                        };
                      }
                      return null;
                    }}
                  />
                )}
              />
            </Stack>
          </Box>
        </Grid>

        {renderActions()}
      </Stack>
    </Form>
  );
}
