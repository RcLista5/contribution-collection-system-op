import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import type { Dayjs } from 'dayjs';

import { ICatalogItem, ICatalogs } from 'src/types/catalog';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

// const ReportsPDFDownload = dynamic(
//   () => import('./contributor-role-pdf').then((mod) => mod.ReportPDFDownload),
//   { ssr: false }
// );

// const ReportsPDFViewer = dynamic(
//   () => import('./contributor-role-pdf').then((mod) => mod.ReportPDFViewer),
//   {
//     ssr: false,
//   }
// );

type Props = {
  readonly report?: ICatalogs;
  readonly currentStatus: string;
  readonly statusOptions: ICatalogItem[];
  readonly startDate?: Dayjs | null;
  readonly endDate?: Dayjs | null;
  readonly onChangeStatus: (event: React.ChangeEvent<HTMLInputElement>) => void;
  readonly onChangeStartDate?: (date: Dayjs | null) => void;
  readonly onChangeEndDate?: (date: Dayjs | null) => void;
  readonly onSearch?: () => void;
  readonly onExportPDF?: () => void;
  readonly onExportExcel?: () => void;
};

export function ReportsToolbar({
  report,
  currentStatus,
  statusOptions,
  startDate = null,
  endDate = null,
  onChangeStatus,
  onChangeStartDate,
  onChangeEndDate,
  onSearch,
  onExportPDF,
  onExportExcel,
}: Props) {
  const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

  // const renderDownloadButton = () =>
  //   report ? (
  //     <ReportsPDFDownload
  //       report={report}
  //       currentStatus={currentStatus}
  //     />
  //   ) : null;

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
            Close
          </Button>
        </DialogActions>
        <Box sx={{ flexGrow: 1, height: 1, overflow: 'hidden' }}>
          {/* {report && (
            <ReportsPDFViewer
              report={report}
              currentStatus={currentStatus}
            />
          )} */}
        </Box>
      </Box>
    </Dialog>
  );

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
                maxDate={endDate || undefined}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    helperText: endDate ? 'No puede ser mayor a la fecha de fin' : '',
                  },
                }}
              />

              <DatePicker
                label="Fecha de fin"
                value={endDate}
                onChange={(date) => onChangeEndDate?.(date)}
                format="DD/MM/YYYY"
                minDate={startDate || undefined}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    helperText: startDate ? 'No puede ser menor a la fecha de inicio' : '',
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
                onClick={onSearch}
                sx={{ minWidth: 120 }}
              >
                Buscar
              </Button>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Exportar PDF">
                  <IconButton
                    onClick={onExportPDF}
                    color="error"
                    sx={{
                      border: 1,
                      borderColor: 'error.main',
                      '&:hover': {
                        backgroundColor: 'error.lighter',
                      },
                    }}
                  >
                    <Iconify icon="solar:file-text-bold" />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Exportar Excel">
                  <IconButton
                    onClick={onExportExcel}
                    color="success"
                    sx={{
                      border: 1,
                      borderColor: 'success.main',
                      '&:hover': {
                        backgroundColor: 'success.lighter',
                      },
                    }}
                  >
                    <Iconify icon="solar:file-text-bold" />
                  </IconButton>
                </Tooltip>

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
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {renderDetailsDialog()}
    </>
  );
}
