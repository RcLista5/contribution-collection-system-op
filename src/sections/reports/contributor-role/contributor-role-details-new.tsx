import { useCallback, useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Dayjs } from 'dayjs';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';

import { useContributorWithContributions } from 'src/hooks/use-reports';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import { ICatalogs } from 'src/types/catalog';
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
    setSearchEnabled(false); // Reset search when status changes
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

  // Get current status name for display
  const currentStatusName =
    OPTIONS_ROLES.find((role) => role.catalog_id === roleId)?.activity_name || '';

  const renderFooter = () => (
    <Box
      sx={{
        py: 3,
        gap: 2,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
      }}
    >
      <div>
        <Typography
          variant="subtitle2"
          sx={{ mb: 0.5 }}
        >
          NOTES
        </Typography>
        <Typography variant="body2">
          We appreciate your business. Should you need us to add VAT or extra notes let us know!
        </Typography>
      </div>

      <Box sx={{ flexGrow: { md: 1 }, textAlign: { md: 'right' } }}>
        <Typography
          variant="subtitle2"
          sx={{ mb: 0.5 }}
        >
          Have a question?
        </Typography>
        <Typography variant="body2">support@minimals.cc</Typography>
      </Box>
    </Box>
  );

  const renderList = () => (
    <Scrollbar sx={{ mt: 5 }}>
      <Table sx={{ minWidth: 960 }}>
        <TableHead>
          <TableRow>
            <TableCell width={40}>#</TableCell>
            <TableCell sx={{ typography: 'subtitle2' }}>Description</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell align="right">Unit price</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHead>
      </Table>
    </Scrollbar>
  );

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
        <Box
          sx={{
            rowGap: 5,
            display: 'grid',
            alignItems: 'center',
            gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
          }}
        >
          <Box
            component="img"
            alt="Reports logo"
            src="/logo/logo-single.svg"
            sx={{ width: 48, height: 48 }}
          />

          <Stack
            spacing={1}
            sx={{ alignItems: { xs: 'flex-start', md: 'flex-end' } }}
          >
            <Label
              variant="soft"
              color={
                (currentStatusName === 'paid' && 'success') ||
                (currentStatusName === 'pending' && 'warning') ||
                (currentStatusName === 'overdue' && 'error') ||
                'default'
              }
            >
              {currentStatusName}
            </Label>

            {/* Debug info */}
            {searchEnabled && (
              <Typography
                variant="body2"
                color="text.secondary"
              >
                {isLoadingContributors
                  ? 'Cargando...'
                  : `${contributorData?.length || 0} registros encontrados`}
              </Typography>
            )}
          </Stack>
        </Box>

        {renderList()}

        <Divider sx={{ borderStyle: 'dashed' }} />

        {renderFooter()}
      </Card>
    </>
  );
}
