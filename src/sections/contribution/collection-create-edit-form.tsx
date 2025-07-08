import type { ICollectionItem } from 'src/types/collection';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import {  useState, useEffect } from 'react';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Collapse from '@mui/material/Collapse';
import { InputAdornment } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

const OPTIONS_CONTRIBUTOR = [{ id: 1, name: 'Juan Pérez' }];
const OPTIONS_PAYMENT_TYPES = [{ id: 1, name: 'Transferencia' }, { id: 2, name: 'Efectivo' }];
const OPTIONS_CONTRIBUTOR_TYPES = [{ id: 1, name: 'Mensual' }];
const OPTIONS_ECONOMIC_ACTIVITIES = [{ id: 1, name: 'Agricultura' }];
const OPTIONS_INSTITUTIONS = [{ id: 1, name: 'Ministerio de Finanzas' }];
const OPTIONS_ROLES = [{ id: 1, name: 'Administrador' }];


export type CollectionCreateSchemaType = zod.infer<typeof CollectionCreateSchema>;

export const CollectionCreateSchema = zod.object({
  collection_id: zod.number().nullable(),
  contributor_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Aportante requerido!' }),
    {
      message: 'Aportante requerido!',
    }
  ),
  collection_date: schemaHelper.date({
    message: { required: 'Fecha de recaudo requerida!' },
  }),
  payment_type_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Tipo de pago requerido!' }),
    {
      message: 'Tipo de pago requerido!',
    }
  ),
  deposit_number: zod.string().min(1, { message: 'Número de depósito requerido!' }),
  //reference_crca: zod.string().min(6, { message: 'Número de CRCA requerido!' }),
  reference_crca: zod.string()
  .transform((value) =>  value.replace(/_/g, ''))
 .superRefine((value, ctx) => {
    if (value.length === 5) {
      ctx.addIssue({
        code: zod.ZodIssueCode.custom,
        message: "Referencia CRCA requerido!",
      });
    } else if (value.length !== 9) {
      ctx.addIssue({
        code: zod.ZodIssueCode.custom,
        message: "Referencia CRCA inválido!",
      });
    }
  }),
    reference_cing: zod.string()
  .transform((value) =>  value.replace(/_/g, ''))
 .superRefine((value, ctx) => {
    if (value.length === 5) {
      ctx.addIssue({
        code: zod.ZodIssueCode.custom,
        message: "Referencia CING requerido!",
      });
    } else if (value.length !== 9) {
      ctx.addIssue({
        code: zod.ZodIssueCode.custom,
        message: "Referencia CING inválido!",
      });
    }
  }),
  // reference_cing: zod.string().min(1, { message: 'Número de CING requerido!' }),
  contribution_amount: schemaHelper.nullableInput(
    zod.number().min(0.01, { message: 'Valor del aporte requerido!' }),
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
  currentCollection?: ICollectionItem;
};

export function CollectionCreateEditForm({ currentCollection }: Props) {
  const router = useRouter();

  const openCollection = useBoolean(true);

  const [catalogs, setCatalogs] = useState<any[]>([]);
  const [loadingCatalogs, setLoadingCatalogs] = useState(true);

  useEffect(() => {
    getCatalogByParents(['TIPO_APORTANTE', 'ACTIVIDAD_ECONOMICA', 'EMPRESA_INSTITUCION', 'CARGOS', 'TIPO_APORTE', 'TIPO_ARCHIVO']).then((data) => {
      setCatalogs(data);
      setLoadingCatalogs(false);
    });
  }, []);

  const OPTIONS_TYPE_AFFILIATION = catalogs.find((item) => item.parent_activity_mnemonic =='TIPO_APORTANTE')?.catalogs ?? [];
  
  console.log("catalog",catalogs, OPTIONS_TYPE_AFFILIATION);
  // const openProperties = useBoolean(true);
  // const openPricing = useBoolean(true);

  // const [includeTaxes, setIncludeTaxes] = useState(false);

  const defaultValues: CollectionCreateSchemaType = {
    collection_id: null,
    contributor_id: null,
    collection_date: '',
    payment_type_id: null,
    deposit_number: '',
    reference_crca: '',
    reference_cing: '',
    contribution_amount: null,
    contribution_type_id: null,
    economic_activity_id: null,
    institution_id: null,
    role_id: null,
  };

  const methods = useForm<CollectionCreateSchemaType>({
    resolver: zodResolver(CollectionCreateSchema),
    defaultValues,
    values: currentCollection,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  console.log('errors', errors);
  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    const updatedData = {
      ...data,
      //taxes: includeTaxes ? defaultValues.taxes : data.taxes,
    };

    try {
      console.info('DATA1:');
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.info('DATA1:');
      reset();
      console.info('DATA1:');
      toast.success(currentCollection ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.contribution.root);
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

  const renderCollection = () => (
    <Card>
      <CardHeader
        title="Datos afiliación"
        action={renderCollapseButton(openCollection.value, openCollection.onToggle)}
        sx={{ mb: 3 }}
      />

      <Collapse in={openCollection.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Field.Select name="contributor_id" label="Aportante">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_CONTRIBUTOR.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.DatePicker
                  name="collection_date"
                  label="Fecha de recaudo"
                  format="DD/MM/YYYY"
                />
                <Field.Select name="payment_type_id" label="Tipo de pago">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_PAYMENT_TYPES.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.InputMask name="reference_crca" label="Referencia CRCA" mask="CRCA-0000"/>
                <Field.InputMask name="reference_cing" label="Referencia CING" mask="CING-0000" />
                <Field.Text
                  name="contribution_amount"
                  label="Valor del aporte"
                  placeholder="0.00"
                  type="number"
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start" sx={{ mr: 0.75 }}>
                          <Box component="span" sx={{ color: 'text.disabled' }}>
                            $
                          </Box>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <Field.Select name="contribution_type_id" label="Tipo de aporte">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_CONTRIBUTOR_TYPES.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Select name="economic_activity_id" label="Actividad económica">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_ECONOMIC_ACTIVITIES.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Select name="institution_id" label="Institución">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_INSTITUTIONS.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Select name="role_id" label="Cargo">
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_ROLES.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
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
        loading={isSubmitting}
      >
        {!currentCollection ? 'Create collection' : 'Save changes'}
      </Button>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 2, md: 4 }} sx={{ mx: 'auto' }}>
        {renderCollection()}
        {renderActions()}
      </Stack>
    </Form>
  );
}
