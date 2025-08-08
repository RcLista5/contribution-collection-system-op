import type { Dayjs } from 'dayjs';
import type { ICatalogItem } from 'src/types/catalog';
import type { ReportsPDFComplete } from 'src/types/report-contributor-role';
import type { ReportSearchSchemaData} from 'src/validations/report.validation';

import dayjs from 'dayjs';
import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useForm } from 'react-hook-form';
import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { DatePicker } from '@mui/x-date-pickers';
import DialogActions from '@mui/material/DialogActions';
import { Grid, Divider, Tooltip, MenuItem, TextField, IconButton } from '@mui/material';

import { ReportSearchSchemaType } from 'src/validations/report.validation';

import { Iconify } from 'src/components/iconify';

type Props = {
  readonly contributors: ReportsPDFComplete;
  readonly currentStatus: string;
  readonly statusOptions: ICatalogItem[];
  readonly startDate?: Dayjs | null;
  readonly endDate?: Dayjs | null;
  readonly onChangeStatus: (event: React.ChangeEvent<HTMLInputElement>) => void;
  readonly onChangeStartDate?: (date: Dayjs | null) => void;
  readonly onChangeEndDate?: (date: Dayjs | null) => void;
  readonly onSearch?: (data: ReportSearchSchemaData) => void;
};

const ReportPDFDownload = dynamic(
  () => import('./contributor-role-pdf').then((mod) => mod.ReportPDFDownload),
  { ssr: false }
);

const ReportPDFViewer = dynamic(
  () => import('./contributor-role-pdf').then((mod) => mod.ReportPDFViewer),
  { ssr: false }
);

export function ReportsToolbar({
  contributors,
  currentStatus,
  statusOptions,
  startDate = null,
  endDate = null,
  onChangeStatus,
  onChangeStartDate,
  onChangeEndDate,
  onSearch,
}: Props) {
  const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

  const renderDownloadButton = () =>
    contributors ? <ReportPDFDownload contributors={contributors} /> : null;

  const renderDetailsDialog = () => (
    <Dialog
      fullScreen
      open={open}
    >
      <Box sx={{ height: 1, display: 'flex', flexDirection: 'column' }}>
        <DialogActions sx={{ p: 1.5 }}>
          <Button
            color="inherit"
            variant="contained"
            onClick={onClose}
          >
            Cerrar
          </Button>
        </DialogActions>
        <Box sx={{ flexGrow: 1, height: 1, overflow: 'hidden' }}>
          {contributors && <ReportPDFViewer contributors={contributors} />}
        </Box>
      </Box>
    </Dialog>
  );

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ReportSearchSchemaData>({
    resolver: ReportSearchSchemaType,
    defaultValues: {
      role_id: Number(currentStatus) || 0,
      start_date: startDate ? startDate.format('YYYY-MM-DD') : '',
      end_date: endDate ? endDate.format('YYYY-MM-DD') : '',
    },
  });

  const onSubmit = (data: ReportSearchSchemaData) => {
    console.log('Form submitted with values:', data);
    onSearch?.(data);
  };

  const handleSearchClick = () => {
    // Actualizar valores antes de validar
    setValue('role_id', Number(currentStatus) || 0);
    setValue('start_date', startDate ? startDate.format('YYYY-MM-DD') : '');
    setValue('end_date', endDate ? endDate.format('YYYY-MM-DD') : '');

    // Enviar el formulario para validar
    handleSubmit(onSubmit)();
  };

  // Efecto para actualizar los valores cuando cambien las props
  useEffect(() => {
    setValue('role_id', Number(currentStatus) || 0);
    setValue('start_date', startDate ? startDate.format('YYYY-MM-DD') : '');
    setValue('end_date', endDate ? endDate.format('YYYY-MM-DD') : '');
  }, [currentStatus, startDate, endDate, setValue]);

  return (
    <>
      <Card sx={{ p: 3, mb: { xs: 3, md: 5 } }}>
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
                gridTemplateColumns: {
                  xs: 'repeat(1, 1fr)',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                },
              }}
            >
              <TextField
                fullWidth
                select
                label="Cargo"
                value={currentStatus}
                onChange={onChangeStatus}
                error={Boolean(errors.role_id)}
                helperText={errors.role_id?.message}
              >
                <Divider sx={{ borderStyle: 'dashed' }} />
                {statusOptions.map((option) => (
                  <MenuItem
                    key={option.catalog_id}
                    value={option.catalog_id}
                  >
                    {option.activity_name}
                  </MenuItem>
                ))}
              </TextField>

              <DatePicker
                label="Fecha de inicio"
                value={startDate}
                onChange={(date) => onChangeStartDate?.(date)}
                format="DD/MM/YYYY"
                maxDate={endDate || dayjs()}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: Boolean(errors.start_date),
                    helperText: errors.start_date?.message,
                  },
                }}
              />

              <DatePicker
                label="Fecha de fin"
                value={endDate}
                onChange={(date) => onChangeEndDate?.(date)}
                format="DD/MM/YYYY"
                minDate={startDate || undefined}
                maxDate={dayjs()}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: Boolean(errors.end_date),
                    helperText: errors.end_date?.message,
                  },
                }}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                gap: 2,
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Button
                variant="contained"
                startIcon={<Iconify icon="eva:search-fill" />}
                onClick={handleSearchClick}
                sx={{ minWidth: 120 }}
              >
                Buscar
              </Button>

              <Box sx={{ display: 'flex', gap: 1 }}>
                {contributors ? (
                  <Tooltip title="Ver reporte">
                    <IconButton
                      onClick={onOpen}
                      color="primary"
                      sx={{
                        border: 1,
                        borderColor: 'primary.main',
                        '&:hover': {
                          backgroundColor: 'primary.lighter',
                        },
                      }}
                    >
                      <Iconify icon="solar:eye-bold" />
                    </IconButton>
                  </Tooltip>
                ) : null}
                {renderDownloadButton()}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {renderDetailsDialog()}
    </>
  );
}
