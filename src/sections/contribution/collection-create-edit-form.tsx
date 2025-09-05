import type { z as zod } from 'zod';
import type { ICatalogs } from 'src/types/catalog';
import type {
  ICollectionBase,
  ICollectionUpdate,
  ICollectionDetails,
  IContributorsNames,
  ICollectionWithUserId,
} from 'src/types/collection';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { useBoolean } from 'minimal-shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import SaveIcon from '@mui/icons-material/Save';
import CardHeader from '@mui/material/CardHeader';
import Autocomplete from '@mui/material/Autocomplete';
import { Typography, InputAdornment } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useContributorById } from 'src/hooks/use-cotributors';
import { useCreateCollection, useUpdateCollection } from 'src/hooks/use-collections';

import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import { CollectionCreateSchema } from 'src/validations/collection.validation';

import { toast } from 'src/components/snackbar';
import { AnimateBorder } from 'src/components/animate';
import { Form, Field } from 'src/components/hook-form';

import { useMockedUser } from 'src/auth/hooks';

import { ContributorsAutocomplete } from './contributor-autocomplete';

export type CollectionCreateSchemaType = zod.infer<typeof CollectionCreateSchema>;

const TYPE_SEARCH = [
  {
    id: 1,
    label: 'DNI del aportante',
  },
  {
    id: 2,
    label: 'Nombre del aportante',
  },
];

// ----------------------------------------------------------------------

type Props = {
  currentCollection: ICollectionDetails;
};

export function CollectionCreateEditForm({ currentCollection }: Props) {
  const router = useRouter();
  const openContributor = useBoolean(true);
  const openCollection = useBoolean(true);
  const { user } = useMockedUser();
  const isEdit = Boolean(currentCollection?.collection_id);
  const collection: ICollectionBase = {
    contributor_id: currentCollection?.contributor.id ?? 0,
    collection_date: currentCollection?.collection_date,
    payment_type_id: currentCollection?.payment_type_id ?? 0,
    deposit_number: currentCollection?.deposit_number ?? '',
    reference_crca: currentCollection?.reference_crca ?? '',
    reference_cing: currentCollection?.reference_cing ?? '',
    contribution_amount: currentCollection?.contribution_amount ?? 0,
    contribution_type_id: currentCollection?.contribution_type_id ?? 0,
    economic_activity_id: currentCollection?.economic_activity_id ?? 0,
    institution_id: currentCollection?.institution_id ?? 0,
    role_id: currentCollection?.role_id ?? 0,
    bank_id: currentCollection?.bank_id ?? 0,
    account_number: currentCollection?.account_number ?? '',
    link_deposit: currentCollection?.link_deposit ?? '',
  };

  const [searchType, setSearchType] = useState<1 | 2>(1);
  const [selectedContributor, setSelectedContributor] = useState<IContributorsNames | null>(null);

  const contributorId = isEdit
    ? currentCollection?.contributor.id
    : selectedContributor?.contributor_id;
  const { data: contributorDetail } = useContributorById(contributorId ?? 0);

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
      'BANCOS',
    ]).then((data) => {
      setCatalogs(data);
      setLoadingCatalogs(false);
    });
  }, []);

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
  const OPTIONS_BANK =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'BANCOS')?.catalogs ?? [];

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
    bank_id: 0,
    account_number: '',
    link_deposit: '',
  };

  const methods = useForm<CollectionCreateSchemaType>({
    resolver: zodResolver(CollectionCreateSchema),
    defaultValues: collection ?? defaultValues,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (data.bank_id === 0) {
        data.bank_id = null;
      }
      if (isEdit) {
        const payload = {
          user_id: user?.id,
          ...data,
          collection_id: currentCollection?.collection_id,
        };
        await updateMutation.mutateAsync(payload as unknown as ICollectionUpdate);
      } else {
        const payload = {
          user_id: user?.id,
          ...data,
        };
        await createMutation.mutateAsync(payload as unknown as ICollectionWithUserId);
      }

      reset();
      router.push(paths.dashboard.contribution.root);
    } catch (error) {
      console.error('Error al guardar el aporte:', error);
      toast.error('Ocurrió un error. Intenta nuevamente.');
    }
  });

  const Item = ({ label, value }: { label: string; value?: string | number }) => (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
      >
        {label}
      </Typography>
      <Typography variant="body1">{value || '-'}</Typography>
    </Box>
  );

  const renderAvatar = () => (
    <AnimateBorder
      sx={{ mb: 2, p: '6px', width: 96, height: 96, borderRadius: '50%' }}
      slotProps={{
        primaryBorder: { size: 120, sx: { color: 'primary.main' } },
      }}
    >
      <Avatar
        src={contributorDetail?.photo_url}
        alt={contributorDetail?.contributor_dni}
        sx={{ width: 1, height: 1 }}
      >
        {contributorDetail?.contributor_dni?.charAt(0).toUpperCase()}
      </Avatar>
    </AnimateBorder>
  );

  const renderContributor = () => (
    <Card>
      <CardHeader
        title="Datos del aportante"
        sx={{ mb: 3 }}
      />

      <Collapse in={openContributor.value}>
        <Divider />
        <Card sx={{ p: 3 }}>
          <Grid
            container
            spacing={2}
          >
            {!isEdit && (
              <>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Field.Select
                    name="search_type"
                    label="Criterio de búsqueda"
                    value={searchType}
                    onChange={(e) => {
                      setSearchType(Number(e.target.value) as 1 | 2);
                      setSelectedContributor(null);
                    }}
                    fullWidth
                  >
                    {TYPE_SEARCH.map((option) => (
                      <MenuItem
                        key={option.id}
                        value={option.id}
                      >
                        {option.label}
                      </MenuItem>
                    ))}
                  </Field.Select>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <ContributorsAutocomplete
                    searchType={searchType}
                    onSelect={(contributor) => {
                      setSelectedContributor(contributor);
                      methods.setValue('contributor_id', contributor.contributor_id);
                    }}
                    placeholder={
                      searchType === 1
                        ? 'Buscar por DNI del aportante'
                        : 'Buscar por nombre del aportante'
                    }
                  />
                </Grid>
              </>
            )}

            <Grid size={{ xs: 12, md: 4 }}>{renderAvatar()}</Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Nombres completos"
                  value={
                    (contributorDetail?.first_name || '-') +
                    ' ' +
                    (contributorDetail?.middle_name || '-') +
                    ' ' +
                    (contributorDetail?.last_name || '-') +
                    ' ' +
                    (contributorDetail?.second_last_name || '-')
                  }
                />
              </Box>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="DNI del aportante"
                  value={contributorDetail?.contributor_dni}
                />
                <Item
                  label="Fecha de registro"
                  value={
                    contributorDetail?.affiliation_date
                      ? dayjs(contributorDetail.affiliation_date).format('DD/MM/YYYY')
                      : '-'
                  }
                />
              </Box>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Institución"
                  value={contributorDetail?.institution_description}
                />
                <Item
                  label="Cargo"
                  value={contributorDetail?.role_description}
                />
              </Box>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Teléfono móvil"
                  value={contributorDetail?.mobile_number}
                />
                <Item
                  label="Correo electrónico"
                  value={contributorDetail?.email}
                />
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Collapse>
    </Card>
  );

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
                <Field.DatePicker
                  name="collection_date"
                  maxDate={dayjs()}
                  format="DD/MM/YYYY"
                />

                <Field.Select
                  name="bank_id"
                  label="Banco"
                >
                  <Divider sx={{ borderStyle: 'dashed' }} />
                  {OPTIONS_BANK.map((option) => (
                    <MenuItem
                      key={option.catalog_id}
                      value={option.catalog_id}
                    >
                      {option.activity_name}
                    </MenuItem>
                  ))}
                </Field.Select>
                <Field.Text
                  name="account_number"
                  label="Número de cuenta"
                />
                <Field.Text
                  name="deposit_number"
                  label="Número de depósito"
                />
                <Field.Text
                  name="link_deposit"
                  label="Link comprobante de depósito"
                />
                <Field.InputMask
                  name="reference_crca"
                  label="Número de CCA"
                  mask="CCA-0000"
                  lazy
                  placeholderChar="CCA-"
                />
                <Field.InputMask
                  name="reference_cing"
                  label="Número de CING"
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
            {renderContributor()}
            {renderCollection()}
            {renderActions()}
          </Stack>
        </Form>
      )}
    </>
  );
}
