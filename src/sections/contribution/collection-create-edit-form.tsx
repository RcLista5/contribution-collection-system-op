import type { ICatalogs } from 'src/types/catalog';
import type { ICollectionBase, ICollectionDetails, ICollectionUpdate } from 'src/types/collection';

import { zodResolver } from '@hookform/resolvers/zod';
import dayjs from 'dayjs';
import { useBoolean } from 'minimal-shared/hooks';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z as zod } from 'zod';

import { InputAdornment } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import {
  useContributorsNames,
  useCreateCollection,
  useUpdateCollection,
} from 'src/hooks/use-collections';

import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { Field, Form, schemaHelper } from 'src/components/hook-form';
import { toast } from 'src/components/snackbar';

import { ContributorsAutocomplete } from './contributor-autocomplete';

export type CollectionCreateSchemaType = zod.infer<typeof CollectionCreateSchema>;

export const CollectionCreateSchema = zod.object({
  // collection_id: zod.number().nullable(),
  contributor_id: zod
    .number({
      required_error: 'Aportante requerido!',
      invalid_type_error: 'Aportante inválido!',
    })
    .min(1, { message: 'Aportante requerido!' }),
  collection_date: schemaHelper.date({
    message: { required: 'Fecha de recaudo requerida!' },
  }),
  payment_type_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Tipo de pago requerido!' }),
    {
      message: 'Tipo de pago requerido!',
    }
  ),
  deposit_number: zod
    .string({
      required_error: 'El número de depósito requerido!',
      invalid_type_error: 'El número de depósito debe ser una cadena de texto',
    })
    .min(1, { message: 'El número de depósito requerido!' })
    .regex(/^\d{10}$/, {
      message: 'El número de depósito debe tener exactamente 10 dígitos numéricos',
    }),
  reference_crca: zod
    .string()
    .transform((value) => value.replace(/_/g, ''))
    .superRefine((value, ctx) => {
      if (value.length === 4) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Referencia CCA requerido!',
        });
      } else if (value.length !== 8) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Referencia CCA inválido!',
        });
      }
    }),
  reference_cing: zod
    .string()
    .transform((value) => value.replace(/_/g, ''))
    .superRefine((value, ctx) => {
      if (value.length === 5) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Referencia CING requerido!',
        });
      } else if (value.length !== 9) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Referencia CING inválido!',
        });
      }
    }),
  contribution_amount: schemaHelper.nullableInput(
    zod
      .number()
      .min(0.01, { message: 'Valor del aporte requerido!' })
      .refine((val) => /^\d+(\.\d{1,2})?$/.test(val.toString()), {
        message: 'Máximo dos decimales permitidos',
      }),
    {
      message: 'Valor del aporte requerido!',
    }
  ),
  contribution_type_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Tipo de aporte requerido!' }),
    {
      message: 'Tipo de aporte requerido!',
    }
  ),
  economic_activity_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Actividad económica requerida!' }),
    {
      message: 'Actividad económica requerida!',
    }
  ),
  institution_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Institución requerida!' }),
    {
      message: 'Institución requerida!',
    }
  ),
  role_id: schemaHelper.nullableInput(zod.number().min(1, { message: 'Cargo requerido!' }), {
    message: 'Cargo requerido!',
  }),
});

// ----------------------------------------------------------------------

type Props = {
  currentCollection: ICollectionDetails;
};

export function CollectionCreateEditForm({ currentCollection }: Props) {
  const router = useRouter();
  const openCollection = useBoolean(true);
  const collection: ICollectionBase = {
    contributor_id: currentCollection?.contributor.id,
    collection_date: currentCollection?.collection_date,
    payment_type_id: currentCollection?.payment_type_id ?? 0,
    deposit_number: currentCollection?.deposit_number ?? '',
    reference_crca: currentCollection?.reference_crca ?? '',
    reference_cing: currentCollection?.reference_cing ?? '',
    contribution_amount: currentCollection?.contribution_amount,
    contribution_type_id: currentCollection?.contribution_type_id ?? 0,
    economic_activity_id: currentCollection?.economic_activity_id ?? 0,
    institution_id: currentCollection?.institution_id ?? 0,
    role_id: currentCollection?.role_id ?? 0,
  };

  const { data: contributorsNames } = useContributorsNames();
  const isEdit = Boolean(currentCollection?.collection_id);

  const createMutation = useCreateCollection();
  const updateMutation = useUpdateCollection();

  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [loadingCatalogs, setLoadingCatalogs] = useState(true);

  useEffect(() => {
    getCatalogByParents([
      'ACTIVIDAD_ECONOMICA',
      'EMPRESA_INSTITUCION',
      'CARGOS',
      'TIPO_APORTE',
      'TIPO_PAGO',
    ]).then((data) => {
      setCatalogs(data);
      setLoadingCatalogs(false);
    });
  }, []); // Add dependency array to avoid warnings

  const OPTIONS_CONTRIBUTOR_TYPES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'TIPO_APORTE')?.catalogs ??
    [];
  const OPTIONS_ECONOMIC_ACTIVITIES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'ACTIVIDAD_ECONOMICA')
      ?.catalogs ?? [];
  const OPTIONS_INSTITUTIONS =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'EMPRESA_INSTITUCION')
      ?.catalogs ?? [];
  const OPTIONS_ROLES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'CARGOS')?.catalogs ?? [];
  const OPTIONS_PAYMENT_TYPES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'TIPO_PAGO')?.catalogs ??
    [];
  console.log('catalog', catalogs, OPTIONS_CONTRIBUTOR_TYPES);

  const defaultValues: ICollectionBase = {
    contributor_id: 0,
    collection_date: '',
    payment_type_id: 0,
    deposit_number: '',
    reference_crca: '',
    reference_cing: '',
    contribution_amount: 0,
    contribution_type_id: 0,
    economic_activity_id: 0,
    institution_id: 0,
    role_id: 0,
  };

  const methods = useForm<CollectionCreateSchemaType>({
    resolver: zodResolver(CollectionCreateSchema),
    defaultValues: collection ?? defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  console.log('errors', errors);

  const onSubmit = handleSubmit(async (data) => {
    console.log('entro al submit');
    try {
      if (isEdit) {
        const payload = {
          ...data,
          collection_id: currentCollection?.collection_id,
        };
        await updateMutation.mutateAsync(payload as ICollectionUpdate);
      } else {
        const payload = { ...data };
        await createMutation.mutateAsync(payload as ICollectionBase);
      }

      reset();
      router.push(paths.dashboard.contribution.root);
    } catch (error) {
      console.error('Error al guardar el aporte:', error);
      toast.error('Ocurrió un error. Intenta nuevamente.');
    }
  });

  const renderCollection = () => (
    <Card>
      <CardHeader
        title="Datos del aporte"
        sx={{ mb: 3 }}
      />

      <Collapse in={openCollection.value}>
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
                <Controller
                  name="contributor_id"
                  control={methods.control}
                  render={({ field }) => {
                    const selectedContributor = contributorsNames?.find(
                      (c) => c.contributor_id === field.value
                    );

                    return (
                      <Box sx={{ gridColumn: '1 / -1' }}>
                        {isEdit ? (
                          <Field.Text
                            name="contributor_display"
                            label="Aportante"
                            value={selectedContributor?.name_text || 'No disponible'}
                            disabled
                          />
                        ) : (
                          <ContributorsAutocomplete
                            contributors={contributorsNames ?? []}
                            onSelect={(contributor) => field.onChange(contributor.contributor_id)}
                            placeholder="Selecciona un aportante"
                          />
                        )}
                      </Box>
                    );
                  }}
                />
                <Field.DatePicker
                  name="collection_date"
                  maxDate={dayjs()}
                  format="DD/MM/YYYY"
                />
                <Field.Select
                  name="payment_type_id"
                  label="Tipo de pago"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_PAYMENT_TYPES.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Text
                  name="deposit_number"
                  label="Número de depósito"
                />
                <Field.InputMask
                  name="reference_crca"
                  label="Referencia CCA"
                  mask="CCA-0000"
                  lazy
                  placeholderChar="CCA-"
                />
                <Field.InputMask
                  name="reference_cing"
                  label="Referencia CING"
                  mask="CING-0000"
                  lazy
                  placeholderChar="CING-"
                />
                <Field.Text
                  name="contribution_amount"
                  label="Valor del aporte"
                  placeholder="0.00"
                  type="number"
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          sx={{ mr: 0.75 }}
                        >
                          <Box
                            component="span"
                            sx={{ color: 'text.disabled' }}
                          >
                            $
                          </Box>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <Field.Select
                  name="contribution_type_id"
                  label="Tipo de aporte"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_CONTRIBUTOR_TYPES.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Select
                  name="economic_activity_id"
                  label="Actividad económica"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_ECONOMIC_ACTIVITIES.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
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
                <Field.Select
                  name="role_id"
                  label="Cargo"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_ROLES.map((option) => (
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
        onClick={() => console.log('errors', errors)}
      >
        {!currentCollection ? 'Guardar' : 'Actualizar'}
      </Button>
    </Box>
  );

  return (
    <>
      {loadingCatalogs ? (
        <Stack
          spacing={{ xs: 2, md: 4 }}
          sx={{ mx: 'auto' }}
        >
          Cargando...
        </Stack>
      ) : (
        <Form
          methods={methods}
          onSubmit={onSubmit}
        >
          <Stack
            spacing={{ xs: 2, md: 4 }}
            sx={{ mx: 'auto' }}
          >
            {renderCollection()}
            {renderActions()}
          </Stack>
        </Form>
      )}
    </>
  );
}
