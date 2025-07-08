import type { IContributorItem } from 'src/types/contributor';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { parseISO, differenceInYears } from 'date-fns';
import { isValidPhoneNumber, isPossiblePhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';

import { fData } from 'src/utils/format-number';

import { countries } from 'src/_mock/_countries';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import { createContributor } from 'src/providers/supabase/contributor-provider';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

export type ContributorCreateSchemaType = zod.infer<typeof ContributorCreateSchema>;
const catalogs = await getCatalogByParents(['TIPO_APORTANTE']);

const OPTIONS_TYPE_AFFILIATION =
  catalogs.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTANTE')?.catalogs ?? [];
console.info('OPTIONS_TYPE_AFFILIATION', OPTIONS_TYPE_AFFILIATION);
export const ContributorCreateSchema = zod
  .object({
    contributor_id: zod.number().nullable(),
    contributor_number: zod.string(),
    photo: schemaHelper.file({ message: 'Foto requerida!' }),
    // contributor_dni: zod.string().min(1, { message: 'DNI requerido!' }),
    contributor_dni: zod
      .string({
        required_error: 'DNI del aportante requerido!',
        invalid_type_error: ' DNI del aportante debe ser una cadena de texto',
      })
      .min(1, { message: 'DNI del aportante requerido!' })
      .regex(/^\d{10}$/, {
        message: 'El DNI del aportante debe tener exactamente 10 dígitos numéricos',
      }),
    contributor_type_id: schemaHelper.nullableInput(
      zod.number().min(1, { message: 'Tipo de aportante requerido!' }),
      {
        message: 'Tipo de aportante requerido!',
      }
    ),
    affiliation_year: schemaHelper.nullableInput(
      zod.number().min(1, { message: 'Año de afialiación requerido!' }),
      {
        message: 'Año de afialiación requerido!',
      }
    ),
    // Fecha de nacimiento
    birth_date: zod.string().refine(
      (value) => {
        const birthDate = parseISO(value);
        return differenceInYears(new Date(), birthDate) >= 18;
      },
      {
        message: 'Debe ser mayor de edad (mínimo 18 años)',
      }
    ),
    //birth_date: schemaHelper.date({ message: { required: 'Fecha de nacimiento es requerida!' } }),
    // birth_country_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'País de nacimiento es requerido!' }),
    //   {
    //     message: 'País de nacimiento es requerido!',
    //   }
    // ),
    // birth_province_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'Cantón de nacimiento es requerido!' }),
    //   {
    //     message: 'Cantón de nacimiento es requerido!',
    //   }
    // ),
    // birth_county_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'Provincia de nacimiento requerido!' }),
    //   {
    //     message: 'Provincia de nacimiento requerido!',
    //   }
    // ),
    residence_country_id: zod.number().gt(0, 'País de residencia requerido!'),
    residence_province_id: zod.number().optional(),
    residence_county_id: zod.number().optional(),
    // País y ubicación de nacimiento
    birth_country_id: zod.number().gt(0, 'País de nacimiento requerido!'),
    birth_province_id: zod.number().optional(),
    birth_county_id: zod.number().optional(),
    // residence_country_id: zod
    //   .number({
    //     required_error: 'El país de residencia es obligatorio',
    //     invalid_type_error: 'El país de residencia es requerido!',
    //   })
    //   .refine((val) => val > 0, {
    //     message: 'El país de residencia es requerido!',
    //   }),

    // residence_province_id: zod
    //   .number({
    //     required_error: 'La provincia es obligatoria',
    //     invalid_type_error: 'Debe seleccionar una provincia válida',
    //   })
    //   .refine((val) => val > 0, {
    //     message: 'Debe seleccionar una provincia válida',
    //   })
    //   .optional(), // Solo se requerirá si residence_country_id es Ecuador

    // residence_county_id: zod
    //   .number({
    //     required_error: 'El cantón es obligatorio',
    //     invalid_type_error: 'Debe seleccionar un cantón válido',
    //   })
    //   .refine((val) => val > 0, {
    //     message: 'Debe seleccionar un cantón válido',
    //   })
    //   .optional(),
    // residence_country_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'País de residencia es requerido!' }),
    //   {
    //     message: 'País de residencia es requerido!',
    //   }
    // ),

    // residence_province_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'Provincia de residencia es requerido!' }),
    //   {
    //     message: 'Provincia de residencia es requerido!',
    //   }
    // ),
    // residence_county_id: schemaHelper.nullableInput(
    //   zod.number().min(1, { message: 'Cantón de residencia requerido!' }),
    //   {
    //     message: 'Cantón de residencia requerido!',
    //   }
    // ),
    first_name: zod.string().min(1, { message: 'Primer nombre requerido!' }),
    middle_name: zod.string().optional(),
    last_name: zod.string().min(1, { message: 'Primer apellido requerido!' }),
    second_last_name: zod.string().optional(),
    address: zod.string().min(1, { message: 'Dirección requerida!' }),
    phone_number: schemaHelper
      .phoneNumber({
        isValid: isPossiblePhoneNumber,
        message: {
          required: 'Teléfono requerido!',
          invalid_type: 'Teléfono inválido!',
        },
      })
      .optional(),
    mobile_number: schemaHelper.phoneNumber({
      isValid: isValidPhoneNumber,
      message: {
        required: 'Celular requerido!',
        invalid_type: 'Celular inválido!',
      },
    }),
    email: zod
      .string()
      .min(1, { message: 'Correo electrónico requerido!' })
      .email({ message: 'Correo electrónico debe ser válido!' }),
    user_id: zod.string().min(1, { message: 'Usuario requerido!' }),
  })
  .superRefine((values, ctx) => {
    const selectedCountryResidence = countries.find(
      (c) => c.country_id === values.residence_country_id
    );
    const isEcuadorResidence = selectedCountryResidence?.name === 'Ecuador';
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
    // Validar provincia/cantón solo si país de nacimiento es Ecuador
    const birthCountry = countries.find((c) => c.country_id === values.birth_country_id);
    const isEcuadorBirth = birthCountry?.name === 'Ecuador';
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

// ----------------------------------------------------------------------

type Props = {
  currentContributor?: IContributorItem;
};

export function ContributorCreateEditForm({ currentContributor }: Props) {
  const router = useRouter();
  //const { user } = useMockedUser();
  const openPersonal = useBoolean(true);
  const openAffiliation = useBoolean(true);
  const openBirth = useBoolean(true);
  const openResidence = useBoolean(true);
  const openContact = useBoolean(true);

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
    affiliation_year: null,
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
    user_id: '',
  };

  const methods = useForm<ContributorCreateSchemaType>({
    resolver: zodResolver(ContributorCreateSchema),
    defaultValues,
    values: currentContributor,
    // ? {
    //     ...currentContributor,
    //     middle_name: currentContributor.middle_name ?? undefined,
    //     second_last_name: currentContributor.second_last_name ?? undefined,
    //   }
    // : undefined,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  console.log('errors', errors);
  const values = watch();
  const selectedCountryResidence = countries.find(
    (c) => c.country_id === values.residence_country_id
  );
  const isEcuadorResidence = selectedCountryResidence?.name === 'Ecuador';

  const selectedCountryBirth = countries.find((c) => c.country_id === values.birth_country_id);
  const isEcuadorBirth = selectedCountryBirth?.name === 'Ecuador';

  // useEffect(() => {
  //   methods.setValue('birth_province_id', null);
  // }, [values.birth_country_id, methods]);

  // useEffect(() => {
  //   methods.setValue('birth_county_id', null);
  // }, [values.birth_country_id, methods]);

  const onSubmit = handleSubmit(async (data) => {
    console.info('DATA0:');
    // Only include contributor_id if it's a number, otherwise omit it
    const user_id = '7e739550-b39d-4572-84c5-7e23688bca80';
    const { contributor_id, ...restData } = data;
    const updatedData = contributor_id != null ? { ...restData, contributor_id } : { ...restData };

    updatedData.user_id = user_id; // Add user_id to the data
    try {
      console.info('DATA1:', updatedData);
      await createContributor(updatedData as IContributorItem);
      //await new Promise((resolve) => setTimeout(resolve, 500));

      console.info('DATA1:');
      //reset();
      console.info('DATA1:');
      toast.success(currentContributor ? 'Update success!' : 'Create success!');
      //router.push(paths.dashboard.contributor.root);
      console.info('DATA', updatedData);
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
        // subheader="Title, short description, image..."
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
                        Permitido *.jpeg, *.jpg, *.png, *.gif
                        <br /> Tamaño máximo de {fData(3145728)}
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
        title="Datos afiliación"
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
                <Field.Select
                  name="affiliation_year"
                  label="Año de afiliación"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {[...Array(100)].map((_, i) => {
                    const y = new Date().getFullYear() - i;
                    return (
                      <MenuItem
                        key={y}
                        value={y}
                      >
                        {y}
                      </MenuItem>
                    );
                  })}
                </Field.Select>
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
        // subheader="Title, short description, image..."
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
                <Field.Phone
                  name="phone_number"
                  label="Teléfono"
                  placeholder="Número de teléfono"
                  defaultCountry="EC"
                />
                <Field.Phone
                  name="mobile_number"
                  label="Celular"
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
      >
        {!currentContributor ? 'Guardar' : 'Save changes'}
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
        {renderBirth()}
        {renderResidence()}
        {renderContact()}
        {renderActions()}
      </Stack>
    </Form>
  );
}
