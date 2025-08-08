import React, { useCallback, useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Dayjs } from 'dayjs';
import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';

import { fCurrency } from 'src/utils/format-number';
import { fDate } from 'src/utils/format-time';

import { useContributorWithContributions } from 'src/hooks/use-reports';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import { ICatalogs } from 'src/types/catalog';
import { Contribution } from 'src/types/report-contributor-role';
import { ReportsToolbar } from './contributor-role-toolbar';

// ----------------------------------------------------------------------

type Props = {
  readonly report?: ICatalogs;
};

export function ReportsDetails({ report }: Props) {
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [searchEnabled, setSearchEnabled] = useState(false);
  const [roleId, setRoleId] = useState<number>(0);
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  useEffect(() => {
    console.log('🏗️ Loading catalogs...');
    getCatalogByParents(['CARGOS']).then((data) => {
      console.log('📊 Catalogs loaded:', data);
      setCatalogs(data);
    });
  }, []);

  const OPTIONS_ROLES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'CARGOS')?.catalogs ?? [];

  // Debug effect to track form values
  useEffect(() => {
    console.log('🎭 Form values updated:');
    console.log('  - roleId:', roleId);
    console.log('  - startDate:', startDate?.format('YYYY-MM-DD'));
    console.log('  - endDate:', endDate?.format('YYYY-MM-DD'));
  }, [roleId, startDate, endDate]);

  // Use the hook to fetch contributor data
  const {
    data: contributorData,
    isLoading: isLoadingContributors,
    error,
  } = useContributorWithContributions({
    roleId: roleId,
    startDate: startDate?.format('YYYY-MM-DD'),
    endDate: endDate?.format('YYYY-MM-DD'),
    enabled: searchEnabled && !!roleId,
  });

  // Debug effect to track hook state changes
  useEffect(() => {
    console.log('🔄 Hook state changed:');
    console.log('  - searchEnabled:', searchEnabled);
    console.log('  - roleId:', roleId);
    console.log('  - isLoadingContributors:', isLoadingContributors);
    console.log('  - contributorData:', contributorData);
    console.log('  - error:', error);
  }, [searchEnabled, roleId, isLoadingContributors, contributorData, error]);

  const validateForm = () => {
    const errors = [];

    if (!roleId || roleId === 0) {
      errors.push('Debe seleccionar un cargo');
    }

    if (!startDate) {
      errors.push('Debe seleccionar una fecha de inicio');
    }

    if (!endDate) {
      errors.push('Debe seleccionar una fecha de fin');
    }

    if (startDate && endDate && startDate.isAfter(endDate)) {
      errors.push('La fecha de inicio no puede ser mayor a la fecha de fin');
    }

    return errors;
  };

  const handleChangeStatus = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedRoleId = Number(event.target.value);
    console.log('🔄 Role changed to:', selectedRoleId);
    setRoleId(selectedRoleId);
    setSearchEnabled(false);
  }, []);

  const handleChangeStartDate = useCallback((date: Dayjs | null) => {
    console.log('📅 Start date changed to:', date?.format('YYYY-MM-DD'));
    setStartDate(date);
    setSearchEnabled(false);
  }, []);

  const handleChangeEndDate = useCallback((date: Dayjs | null) => {
    console.log('📅 End date changed to:', date?.format('YYYY-MM-DD'));
    setEndDate(date);
    setSearchEnabled(false);
  }, []);

  const handleSearch = useCallback(() => {
    console.log('🔍 handleSearch called');

    const validationErrors = validateForm();
    console.log('✅ Validation errors:', validationErrors);

    if (validationErrors.length === 0) {
      console.log('✅ Form is valid, enabling search');
      setSearchEnabled(true);
    } else {
      console.log('❌ Form is invalid, cannot search');
      validationErrors.forEach((error) => {
        toast.error(error);
      });
    }
  }, [roleId, startDate, endDate]);

  const handleToggleRow = useCallback((contributorId: number) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(contributorId)) {
        newSet.delete(contributorId);
      } else {
        newSet.add(contributorId);
      }
      return newSet;
    });
  }, []);

  return (
    <>
      <ReportsToolbar
        report={report}
        currentStatus={String(roleId)}
        onChangeStatus={handleChangeStatus}
        statusOptions={OPTIONS_ROLES}
        startDate={startDate}
        endDate={endDate}
        onChangeStartDate={handleChangeStartDate}
        onChangeEndDate={handleChangeEndDate}
        onSearch={handleSearch}
      />

      <Card sx={{ pt: 5, px: 5 }}>
        {/* Header con logos y título */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 4,
          }}
        >
          {/* Logo izquierdo */}
          <Box
            component="img"
            alt="Logo principal"
            src="/logo/logo-single.png"
            sx={{ width: 60, height: 60 }}
          />

          {/* Título centrado */}
          <Box sx={{ textAlign: 'center', flex: 1, mx: 2 }}>
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{ mb: 1 }}
            >
              REVOLUCION CIUDADANA
            </Typography>
            <Typography
              variant="h6"
              fontWeight="medium"
            >
              REPORTE DE APORTANTES POR CARGO
            </Typography>
          </Box>

          {/* Logo derecho */}
          <Box
            component="img"
            alt="RC5 Logo"
            src="/logo/rc5.png"
            sx={{ width: 60, height: 60 }}
          />
        </Box>

        {/* Información de búsqueda */}
        {searchEnabled && (
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography
              variant="body1"
              sx={{ mb: 1 }}
            >
              <strong>Cargo:</strong>{' '}
              {OPTIONS_ROLES.find((c) => c.catalog_id === roleId)?.activity_name || 'No encontrado'}
            </Typography>
            <Typography
              variant="body1"
              sx={{ mb: 1 }}
            >
              <strong>Período:</strong> {startDate?.format('DD/MM/YYYY')} -{' '}
              {endDate?.format('DD/MM/YYYY')}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {isLoadingContributors
                ? 'Cargando datos...'
                : `Total de aportantes: ${contributorData?.length || 0}`}
            </Typography>
          </Box>
        )}

        {/* Tabla de resultados */}
        {searchEnabled &&
          !isLoadingContributors &&
          contributorData &&
          contributorData.length > 0 && (
            <TableContainer
              component={Paper}
              sx={{ mt: 3 }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell width={40}></TableCell>
                    <TableCell>
                      <strong>Nombres</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Cédula</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Total Aportes</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Cantidad</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {contributorData.map((contributor) => (
                    <React.Fragment key={contributor.contributor_id}>
                      {/* Fila principal del aportante */}
                      <TableRow hover>
                        <TableCell>
                          <IconButton
                            size="small"
                            onClick={() => handleToggleRow(contributor.contributor_id)}
                          >
                            <Iconify
                              icon={
                                expandedRows.has(contributor.contributor_id)
                                  ? 'eva:arrow-ios-upward-fill'
                                  : 'eva:arrow-ios-downward-fill'
                              }
                            />
                          </IconButton>
                        </TableCell>
                        <TableCell>{contributor.full_name}</TableCell>
                        <TableCell>{contributor.dni}</TableCell>
                        <TableCell>
                          {fCurrency(
                            contributor.aportes?.reduce(
                              (sum, c) => sum + c.contribution_amount,
                              0
                            ) || 0
                          )}
                        </TableCell>
                        <TableCell>{contributor.aportes?.length || 0}</TableCell>
                      </TableRow>

                      {/* Fila expandible con detalles de aportes */}
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          sx={{ p: 0 }}
                        >
                          <Collapse
                            in={expandedRows.has(contributor.contributor_id)}
                            timeout="auto"
                            unmountOnExit
                          >
                            <Box sx={{ p: 2 }}>
                              <Typography
                                variant="h6"
                                gutterBottom
                              >
                                Detalle de Aportes
                              </Typography>
                              <Table size="small">
                                <TableHead>
                                  <TableRow>
                                    <TableCell>
                                      <strong>Número de aporte</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>N° CCA</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>N° Ingreso</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Valor del aporte</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Fecha del aporte</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Tipo de pago</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Banco</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>N° Cuenta</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>N° Depósito</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Tipo de aporte</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Actividad Económica</strong>
                                    </TableCell>
                                    <TableCell>
                                      <strong>Institución</strong>
                                    </TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {contributor.aportes?.map((contribution: Contribution) => (
                                    <TableRow key={contribution.collection_id}>
                                      <TableCell>
                                        {contribution.contribution_number || '-'}
                                      </TableCell>
                                      <TableCell>{contribution.reference_crca || '-'}</TableCell>
                                      <TableCell>{contribution.reference_cing || '-'}</TableCell>
                                      <TableCell>
                                        {fCurrency(contribution.contribution_amount, {
                                          currency: 'USD',
                                          minimumFractionDigits: 2,
                                        })}
                                      </TableCell>
                                      <TableCell>{fDate(contribution.collection_date)}</TableCell>
                                      <TableCell>{contribution.payment_type || '-'}</TableCell>
                                      <TableCell>{contribution.bank || '-'}</TableCell>
                                      <TableCell>{contribution.account_number || '-'}</TableCell>
                                      <TableCell>{contribution.deposit_number || '-'}</TableCell>
                                      <TableCell>{contribution.contribution_type || '-'}</TableCell>
                                      <TableCell>{contribution.economic_activity || '-'}</TableCell>
                                      <TableCell>{contribution.institution || '-'}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

        {/* Mensaje cuando no hay datos */}
        {searchEnabled &&
          !isLoadingContributors &&
          (!contributorData || contributorData.length === 0) && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography
                variant="body1"
                color="text.secondary"
              >
                No se encontraron aportantes para los criterios seleccionados
              </Typography>
            </Box>
          )}
      </Card>
    </>
  );
}
