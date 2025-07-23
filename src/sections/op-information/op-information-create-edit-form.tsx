import type { ICatalogs } from 'src/types/catalog';
import type { IOpInformationItem } from 'src/types/op-information';

import zod from 'zod';
import { useBoolean } from 'minimal-shared/hooks';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect, useCallback } from 'react';
import { isValidPhoneNumber, isPossiblePhoneNumber } from 'react-phone-number-input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import { MenuItem, Skeleton, Typography, CircularProgress } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import {
  useOpInformation,
  useCreateOpInformation,
  useUpdateOpInformation,
} from 'src/hooks/use-information';

import { DashboardContent } from 'src/layouts/dashboard';
import { REGEX_TEXT_ONLY_NUMBERS } from 'src/validations/validators';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { Upload } from 'src/components/upload';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

export function OpInformationCreateEditForm() {
  const router = useRouter();
  const openInformation = useBoolean(true);
  const openPresident = useBoolean(true);

  const { data: opInformation } = useOpInformation();
  const createMutation = useCreateOpInformation();
  const updateMutation = useUpdateOpInformation();
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);

  const fetchData = useCallback(async () => {
    const catalogsData = await getCatalogByParents(['CARGOS_OP']);
    setCatalogs(catalogsData);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const [loadingPhoto, setLoadingPhoto] = useState<boolean>(
    !!opInformation?.president_signature_url
  );

  const OPTIONS_TYPE_POSITION =
    catalogs.find((item) => item.parent_activity_mnemonic == 'CARGOS_OP')?.catalogs ?? [];

  type OpInformationCreateSchemaType = zod.infer<typeof OpInformationCreateSchema>;

  const OpInformationCreateSchema = zod.object({
    data_id: zod.number().optional(),
    dni: zod
      .string({ required_error: 'El Ruc requerido!' })
      .nonempty('El Ruc requerido!')
      .regex(REGEX_TEXT_ONLY_NUMBERS, { message: 'Solo se permiten números!' })
      .length(13, { message: 'El Ruc debe tener exactamente 13 dígitos!' }),
    name: zod.string().nonempty('Nombre requerido!'),
    alias: zod.string().nonempty('Alias requerido!'),
    abbreviation: zod
      .string({ required_error: 'Las siglas son requeridas!' })
      .nonempty('Las siglas son requerido!')
      .max(10, { message: 'Las siglas deben tener máximo 10 dígitos!' }),
    phone_number: zod
      .string()
      .nonempty('Número de teléfono requerido!')
      .transform((value) => value.replace(/\D/g, '')) // eliminar todo excepto números
      .refine((val) => isPossiblePhoneNumber(val, 'EC'), {
        message: 'Número de teléfono inválido!',
      })
      .optional(),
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
      .email({ message: 'Correo electrónico debe ser válido!' }),
    president_signature: schemaHelper.file({ message: 'Firma requerida!' }),
    president_signature_url: zod.string().optional(),
    president_name: zod
      .string()
      .nonempty('Nombre del presidente requerido!')
      .max(50, 'El nombre del presidente no puede tener más de 50 caracteres'),
    president_alias: zod
      .string()
      .nonempty('Alias del presidente requerido!')
      .max(50, 'El alias del presidente no puede tener más de 50 caracteres'),
    president_position: schemaHelper.nullableInput(
      zod.number().min(1, { message: 'Cargo del presidente requerido!' }),
      {
        message: 'Cargo del presidente requerido!',
      }
    ),
    president_dni: zod
      .string({ required_error: 'DNI del presidente requerido!' })
      .nonempty('El DNI del presidente requerido!')
      .regex(REGEX_TEXT_ONLY_NUMBERS, { message: 'Solo se permiten números!' })
      .length(10, { message: 'El DNI debe tener exactamente 10 dígitos!' }),
    status: zod.boolean().optional(),
    address: zod
      .string({ required_error: 'La dirección requerida!' })
      .nonempty('La dirección requerida!')
      .max(255, { message: 'La dirección de 255 dígitos!' }),
  });
  const defaultValues: OpInformationCreateSchemaType = {
    data_id: 0,
    dni: '',
    name: '',
    alias: '',
    email: '',
    phone_number: '',
    mobile_number: '',
    president_signature: '',
    president_signature_url: '',
    president_name: '',
    president_alias: '',
    president_position: null,
    president_dni: '',
    abbreviation: '',
    address: '',
    status: true,
  };
  const currentOpInformation = {
    data_id: opInformation?.data_id ?? 0,
    dni: opInformation?.dni ?? '',
    name: opInformation?.name ?? '',
    alias: opInformation?.alias ?? '',
    email: opInformation?.email ?? '',
    phone_number: opInformation?.phone_number ?? '',
    mobile_number: opInformation?.mobile_number ?? '',
    president_signature: opInformation?.president_signature ?? '',
    president_signature_url: opInformation?.president_signature_url ?? '',
    president_name: opInformation?.president_name ?? '',
    president_alias: opInformation?.president_alias ?? '',
    president_position: opInformation?.president_position ?? null,
    president_dni: opInformation?.president_dni ?? '',
    abbreviation: opInformation?.abbreviation ?? '',
    address: opInformation?.address ?? '',
    status: opInformation?.status ?? true,
  };

  const methods = useForm<OpInformationCreateSchemaType>({
    resolver: zodResolver(OpInformationCreateSchema),
    defaultValues,
    values: currentOpInformation,
  });

  const {
    reset,
    watch,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const firstError =
        errors.dni?.message ||
        errors.name?.message ||
        errors.address?.message ||
        errors.email?.message ||
        errors.phone_number?.message ||
        errors.president_dni?.message ||
        errors.president_name?.message ||
        errors.president_alias?.message ||
        errors.president_position?.message ||
        errors.president_signature?.message;

      if (firstError) {
        toast.error(`${firstError}`);
      }
    }
  }, [errors]);

  useEffect(() => {
    const fetchPhoto = async () => {
      if (opInformation?.president_signature_url) {
        try {
          const response = await fetch(opInformation.president_signature_url);
          const blob = await response.blob();

          if (blob.size > 0) {
            const filename = opInformation.president_signature_url.split('/').pop() ?? 'photo.png';
            const file1 = new File([blob], filename, { type: blob.type });
            setValue('president_signature', file1, { shouldValidate: true });
          } else {
            console.warn('Imagen vacía. Blob size = 0.');
          }
        } catch (error) {
          console.error('Error al cargar imagen:', error);
        } finally {
          setLoadingPhoto(false);
        }
      } else {
        setLoadingPhoto(false);
      }
    };

    fetchPhoto();
  }, [setValue, opInformation?.president_signature_url]);

  const handleDropSingleFile = useCallback(
    (acceptedFiles: File[], onChange: (value: File) => void) => {
      const uploadedFile = acceptedFiles[0];
      onChange(uploadedFile);
    },
    []
  );
  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    const { data_id, ...restData } = data;
    const updatedData = data_id != null ? { ...restData, data_id } : { ...restData };
    try {
      if (data.data_id) {
        await updateMutation.mutateAsync(updatedData as IOpInformationItem);
      } else {
        await createMutation.mutateAsync(updatedData as IOpInformationItem);
      }
      console.info('currentContributor:', updatedData);

      toast.success(
        currentOpInformation.data_id !== 0
          ? 'Organización política actualizada exitosamente!'
          : 'Organización política creada exitosamente!'
      );
      reset();
      router.refresh();
      fetchData();
    } catch (error) {
      console.error(error);
    }
  });

  const renderCollapseButton = (value: boolean, onToggle: () => void) => (
    <IconButton onClick={onToggle}>
      <Iconify icon={value ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'} />
    </IconButton>
  );

  const renderInformation = () => (
    <Card>
      <CardHeader
        title="Datos Organización Política"
        action={renderCollapseButton(openInformation.value, openInformation.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openInformation.value}>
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
                  name="dni"
                  label="Ruc"
                />

                <Field.Text
                  name="name"
                  label="Nombre"
                />
                <Field.Text
                  name="alias"
                  label="Alias"
                />
                <Field.Text
                  name="abbreviation"
                  label="Siglas"
                />
                <Field.Text
                  name="email"
                  label="Correo eléctronico"
                />
                <Field.InputMask
                  name="phone_number"
                  label="Número de teléfono"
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
              </Box>
            </Grid>
            <Grid
              size={{ xs: 12, md: 12 }}
              pb={2}
            >
              <Box
                sx={{
                  display: 'grid',
                }}
              >
                <Field.Text
                  name="address"
                  label="Dirección matriz"
                />
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );
  const renderPresident = () => (
    <Card>
      <CardHeader
        title="Datos Presidente/a"
        action={renderCollapseButton(openPresident.value, openPresident.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openPresident.value}>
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
                  name="president_dni"
                  label="DNI"
                />
                <Field.Text
                  name="president_name"
                  label="Nombre"
                />
                <Field.Select
                  name="president_position"
                  label="Cargo"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_TYPE_POSITION.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Text
                  name="president_alias"
                  label="Alias"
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
                    Firma
                  </Typography>

                  <Controller
                    name="president_signature"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Upload
                        value={field.value}
                        onDrop={(acceptedFiles) =>
                          handleDropSingleFile(acceptedFiles, field.onChange)
                        }
                        onDelete={() => {
                          field.onChange(null);
                        }}
                        error={!!fieldState.error}
                        helperText={fieldState.error?.message}
                        validator={(uploadedFile) => {
                          const allowedTypes = ['image/jpeg', 'image/png'];
                          if (!allowedTypes.includes(uploadedFile.type)) {
                            return {
                              code: 'file-invalid-type',
                              message: 'Tipo de archivo no permitido. Solo JPG o PNG.',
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
        onClick={() => {
          console.info('values:', values);
          console.info('errors:', errors);
        }}
      >
        {currentOpInformation.data_id === 0 ? 'Guardar' : 'Actualizar'}
      </Button>
    </Box>
  );

  if (loadingPhoto) {
    return (
      <DashboardContent>
        <Box sx={{ mb: 3 }}>
          <Skeleton
            variant="text"
            width={300}
            height={60}
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }

  return (
    <Form
      methods={methods}
      onSubmit={onSubmit}
    >
      <Stack
        spacing={{ xs: 2, md: 4 }}
        sx={{ mx: 'auto' }}
      >
        {renderInformation()}
        {renderPresident()}
        {renderActions()}
      </Stack>
    </Form>
  );
}
