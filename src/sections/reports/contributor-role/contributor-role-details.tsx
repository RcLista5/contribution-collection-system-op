import type { ICatalogs } from 'src/types/catalog';
import type { Contribution } from 'src/types/report-contributor-role';
import type { ReportSearchSchemaData } from 'src/validations/report.validation';

import dayjs, { type Dayjs } from 'dayjs';
import React, { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import Collapse from '@mui/material/Collapse';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';

import { useContributorWithContributions } from 'src/hooks/use-reports';

import { fDate } from 'src/utils/format-time';
import { fCurrency } from 'src/utils/format-number';

import { useDispatch } from 'src/store/hook';
import { setReportPDFData } from 'src/slices/reports-pdf';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { Iconify } from 'src/components/iconify';

import { ReportsToolbar } from './contributor-role-toolbar';

// ----------------------------------------------------------------------

export function ReportsDetails() {
  const dispatch = useDispatch();
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [searchEnabled, setSearchEnabled] = useState(false);
  const [roleId, setRoleId] = useState<number>(0);
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [contributorsComplete, setContributorsComplete] = useState<any>(null);

  useEffect(() => {
    getCatalogByParents(['CARGOS']).then((data) => {
      setCatalogs(data);
    });
  }, []);

  const OPTIONS_ROLES =
    catalogs.find((item: ICatalogs) => item.parent_activity_mnemonic == 'CARGOS')?.catalogs ?? [];

  const { data: contributorData, isLoading: isLoadingContributors } =
    useContributorWithContributions({
      roleId,
      startDate: startDate?.format('YYYY-MM-DD'),
      endDate: endDate?.format('YYYY-MM-DD'),
      enabled: searchEnabled && !!roleId,
    });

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

  const handleSearch = useCallback((data: ReportSearchSchemaData) => {
    console.log('🔍 Search with validated data:', data);
    setRoleId(data.role_id);
    setStartDate(dayjs(data.start_date));
    setEndDate(dayjs(data.end_date));
    setSearchEnabled(true);
    // El guardado en Redux y estado local se hará en un useEffect
  }, []);

  // Efecto para guardar los datos completos cuando contributorData esté listo y la búsqueda esté habilitada
  useEffect(() => {
    if (searchEnabled && roleId && startDate && endDate && contributorData) {
      const roleName = OPTIONS_ROLES.find((c) => c.catalog_id === roleId)?.activity_name || '';
      const contributorsCompleteData = {
        filters: {
          role_id: roleId,
          role_name: roleName,
          start_date: startDate.format('YYYY-MM-DD'),
          end_date: endDate.format('YYYY-MM-DD'),
        },
        contributors: contributorData ?? [],
        generatedAt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      };
      setContributorsComplete(contributorsCompleteData);
      dispatch(setReportPDFData(contributorsCompleteData));
    }
  }, [searchEnabled, roleId, startDate, endDate, contributorData, OPTIONS_ROLES, dispatch]);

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
        contributors={contributorsComplete}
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
                    <TableCell width={40} />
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
