import type { ICatalogs } from 'src/types/catalog';
import type { IOpInformationItem } from 'src/types/op-information';

import zod from 'zod';
import { useForm } from 'react-hook-form';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect, useCallback } from 'react';
import { isValidPhoneNumber, isPossiblePhoneNumber } from 'react-phone-number-input';

// Regex to allow only numbers
const REGEX_TEXT_ONLY_NUMBERS = /^\d+$/;

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import { MenuItem, Typography } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import {
  createOpInformation,
  updateOpInformation,
  getAllOpInformations,
} from 'src/providers/supabase/information-provider';

import { Upload } from 'src/components/upload';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

type Props = {
  currentOpInformation?: IOpInformationItem;
};
// { currentOpInformation }: Props
export function OpInformationCreateEditForm() {
  const router = useRouter();
  //const { user } = useMockedUser();
  const openInformation = useBoolean(true);
  const openPresident = useBoolean(true);

  const [file, setFile] = useState<File | string | null>(null);
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [opInformations, setOpInformations] = useState<IOpInformationItem | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const catalogsData = await getCatalogByParents(['CARGOS_OP']);
      const opInformationsData = await getAllOpInformations();
      setOpInformations(opInformationsData);
      setCatalogs(catalogsData);
    };

    fetchData();
  }, []);
  console.info('opInformations:', opInformations);

  const OPTIONS_TYPE_POSITION =
    catalogs.find((item) => item.parent_activity_mnemonic == 'CARGOS_OP')?.catalogs ?? [];

  type OpInformationCreateSchemaType = zod.infer<typeof OpInformationCreateSchema>;

  // const catalogs = await getCatalogByParents(['TIPO_APORTANTE']);

  // const OPTIONS_TYPE_POSITION =
  //   catalogs.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTANTE')?.catalogs ?? [];
  const OpInformationCreateSchema = zod.object({
    data_id: zod.number().optional(),
    // dni: zod
    //   .string()
    //   .regex(REGEX_TEXT_ONLY_NUMBERS, { message: 'Solo se permiten números' })
    //   .max(20, 'El DNI debe tener máximo 20 dígitos')
    //   .min(1, { message: 'El DNI es obligatorio' }),
    dni: zod
      .string({ required_error: 'El Ruc requerido!' })
      .nonempty('El Ruc requerido!')
      .regex(REGEX_TEXT_ONLY_NUMBERS, { message: 'Solo se permiten números!' })
      .length(13, { message: 'El Ruc debe tener exactamente 13 dígitos!' }),
    name: zod.string().nonempty('Nombre requerido!'),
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

    president_signature: schemaHelper.file({ message: 'Firma requerida!' }),
    president_signature_url: zod.string().optional(),
    president_name: zod.string().min(1, { message: 'Nombre del presidente requerido!' }),
    // president_position: zod.number().min(1, { message: 'Cargo del presidente requerido!' }),
    president_position: schemaHelper.nullableInput(
      zod.number().min(1, { message: 'Cargo del presidente requerido!' }),
      {
        message: 'Cargo del presidente requerido!',
      }
    ),
    president_dni: zod.string().min(1, { message: 'DNI del presidente requerido!' }),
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
    data_id: opInformations?.data_id ?? 0,
    dni: opInformations?.dni ?? '',
    name: opInformations?.name ?? '',
    email: opInformations?.email ?? '',
    phone_number: opInformations?.phone_number ?? '',
    mobile_number: opInformations?.mobile_number ?? '',
    president_signature: opInformations?.president_signature ?? '',
    president_signature_url: opInformations?.president_signature_url ?? '',
    president_name: opInformations?.president_name ?? '',
    president_position: opInformations?.president_position ?? null,
    president_dni: opInformations?.president_dni ?? '',
    status: opInformations?.status ?? false,
  };

  const methods = useForm<OpInformationCreateSchemaType>({
    resolver: zodResolver(OpInformationCreateSchema),
    defaultValues,
    values: currentOpInformation,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const handleDropSingleFile = useCallback(
    (acceptedFiles: File[]) => {
      const newFile = acceptedFiles[0];
      setFile(newFile);
      setValue('president_signature', newFile, { shouldValidate: true }); // 👈 Vincula al formulario
    },
    [setValue]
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
      reset();
      toast.success(
        currentOpInformation.data_id !== 0
          ? 'Organización política actualizada exitosamente!'
          : 'Organización política creada exitosamente!'
      );
      router.refresh();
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
                  <Upload
                    value={file}
                    // accept={{
                    //   'image/*': ['.jpg', '.jpeg', '.png'],
                    // }}
                    validator={(uploadedFile) => {
                      const allowedTypes = ['image/jpeg', 'image/png'];
                      if (!allowedTypes.includes(uploadedFile.type)) {
                        return {
                          code: 'file-invalid-type',
                          message:
                            'Tipo de archivo no permitido. Solo se aceptan .jpg, .jpeg, .png.',
                        };
                      }
                      return null;
                    }}
                    onDrop={handleDropSingleFile}
                    onDelete={() => {
                      setFile(null);
                      setValue('president_signature', null, { shouldValidate: true }); // 👈 Borra del formulario también
                    }}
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
        {currentOpInformation.data_id === 0 ? 'Guardar' : 'Save changes'}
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
        {renderInformation()}
        {renderPresident()}

        {renderActions()}
      </Stack>
    </Form>
  );
}
