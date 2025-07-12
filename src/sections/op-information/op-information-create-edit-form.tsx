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

import { DashboardContent } from 'src/layouts/dashboard';
import { REGEX_TEXT_ONLY_NUMBERS } from 'src/validations/validators';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import {
  getOpInformation,
  createOpInformation,
  updateOpInformation,
} from 'src/providers/supabase/information-provider';

import { Upload } from 'src/components/upload';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

export function OpInformationCreateEditForm() {
  const router = useRouter();
  //const { user } = useMockedUser();
  const openInformation = useBoolean(true);
  const openPresident = useBoolean(true);
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [opInformation, setOpInformation] = useState<IOpInformationItem | null>(null);

  const fetchData = useCallback(async () => {
    const catalogsData = await getCatalogByParents(['CARGOS_OP']);
    const opInformationsData = await getOpInformation();
    setOpInformation(opInformationsData);
    setCatalogs(catalogsData);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const [loadingPhoto, setLoadingPhoto] = useState<boolean>(
    !!opInformation?.president_signature_url
  );

  // // Obtener catálogos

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
    phone_number: zod
      .string()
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
    president_name: zod.string().min(1, { message: 'Nombre del presidente requerido!' }),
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
  });
  const defaultValues: OpInformationCreateSchemaType = {
    data_id: 0,
    dni: '',
    name: '',
    email: '',
    phone_number: '',
    mobile_number: '',
    president_signature: '',
    president_signature_url: '',
    president_name: '',
    president_position: null,
    president_dni: '',
    status: true,
  };
  const currentOpInformation = {
    data_id: opInformation?.data_id ?? 0,
    dni: opInformation?.dni ?? '',
    name: opInformation?.name ?? '',
    email: opInformation?.email ?? '',
    phone_number: opInformation?.phone_number ?? '',
    mobile_number: opInformation?.mobile_number ?? '',
    president_signature: opInformation?.president_signature ?? '',
    president_signature_url: opInformation?.president_signature_url ?? '',
    president_name: opInformation?.president_name ?? '',
    president_position: opInformation?.president_position ?? null,
    president_dni: opInformation?.president_dni ?? '',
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
  console.info('errorss:', errors);
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const firstError =
        errors.dni?.message ||
        errors.name?.message ||
        errors.email?.message ||
        errors.president_dni?.message ||
        errors.president_name?.message ||
        errors.president_position?.message ||
        errors.president_signature?.message;

      if (firstError) {
        toast.error(`${firstError}`);
      }
    }
  }, [errors]);

  // Obtener la imagen desde photo_url
  useEffect(() => {
    const fetchPhoto = async () => {
      if (opInformation?.president_signature_url) {
        try {
          const response = await fetch(opInformation.president_signature_url);
          const blob = await response.blob();

          if (blob.size > 0) {
            const filename = opInformation.president_signature_url.split('/').pop() ?? 'photo.png';
            const file1 = new File([blob], filename, { type: blob.type });
            // setFileSignature(file1);
            setValue('president_signature', file1, { shouldValidate: true }); // 👈 Vincula al formulario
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
        await updateOpInformation(updatedData as IOpInformationItem);
      } else {
        await createOpInformation(updatedData as IOpInformationItem);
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
      //router.push(paths.dashboard.opInformation.new);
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

  const renderInformation = () => (
    <Card>
      <CardHeader
        title="Datos Organización Política"
        // subheader="Representante legal, presidente"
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
                  name="dni"
                  label="Ruc"
                />

                <Field.Text
                  name="name"
                  label="Nombre"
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
  const renderPresident = () => (
    <Card>
      <CardHeader
        title="Datos Presidente"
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
                  label="DNI del presidente"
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
                    Fimbre del presidente/a
                  </Typography>

                  <Controller
                    name="president_signature"
                    control={control}
                    // rules={{
                    //   required: 'Debe subir una imagen',
                    //   validate: (file1) => file1 instanceof File || 'Archivo inválido',
                    // }}
                    render={({ field, fieldState }) => (
                      <Upload
                        value={field.value}
                        onDrop={(acceptedFiles) =>
                          handleDropSingleFile(acceptedFiles, field.onChange)
                        }
                        onDelete={() => {
                          field.onChange(null); // Eliminar del form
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

  // Mostrar Skeleton mientras carga la imagen
  if (loadingPhoto) {
    return (
      <DashboardContent>
        <Box sx={{ mb: 3 }}>
          <Skeleton
            variant="text"
            width={300}
            height={40}
          />
          <Skeleton
            variant="rectangular"
            height={300}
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
