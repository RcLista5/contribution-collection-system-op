'use client';

import type {
  GridColDef,
  GridRowSelectionModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import type { IUsersTableFilters, IAdminDetails } from 'src/types/users';

import { useDispatch } from 'react-redux';
import { useBoolean, useSetState } from 'minimal-shared/hooks';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { esES } from '@mui/x-data-grid/locales';
import { DataGrid, gridClasses } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';
import { setSelectedCollection } from 'src/slices/collection';
import { useAdmins, useDeleteAdmin } from 'src/hooks/use-users';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { DeletePopup } from 'src/components/pop-up/delete-pop-up';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

import { RenderCellCreatedAt, RenderCellUpdatedAt, RenderCellUser } from '../users-table-row';
import { Typography } from '@mui/material';

// ----------------------------------------------------------------------

const HIDE_COLUMNS = {};
const HIDE_COLUMNS_TOGGLABLE = ['payment_type'];

// ----------------------------------------------------------------------

export function UsersListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { data: admins, isLoading, refetch } = useAdmins();
  const deleteAdmin = useDeleteAdmin();

  const [tableData, setTableData] = useState<IAdminDetails[]>(admins ?? []);
  const [selectedRow, setSelectedRow] = useState<IAdminDetails | null>(null);

  const filters = useSetState<IUsersTableFilters>({
    publish: [],
    stock: [],
  });

  const [columnVisibilityModel, setColumnVisibilityModel] =
    useState<GridColumnVisibilityModel>(HIDE_COLUMNS);

  useEffect(() => {
    setTableData(admins ?? []);
  }, [admins]);

  const dataFiltered = applyFilter({
    inputData: tableData,
    filters: filters.state,
  });
  const handleDeleteRow = useCallback(
    async (id: string) => {
      if (!id) {
        toast.error('ID inválido para eliminar.');
        return;
      }

      try {
        setTableData((prev) => prev.filter((row) => row.id !== id));

        confirmDialog.onFalse();

        if (deleteAdmin) {
          await deleteAdmin.mutateAsync(id);
          toast.success('¡Eliminado correctamente!');
        } else {
          toast.error('La acción de eliminación no está disponible.');
        }
      } catch (error: any) {
        toast.error(`Error al eliminar: ${error.message}`);
      }
    },
    [deleteAdmin, confirmDialog, setTableData]
  );

  const columns = useGetColumns({ confirmDialog, setSelectedRow });

  const renderConfirmDialog = () => (
    <DeletePopup
      open={confirmDialog.value}
      sectionName="Aportes"
      itemName={`Depósito ${selectedRow?.names ?? ''}`}
      onConfirm={() => handleDeleteRow(selectedRow?.id ?? '')}
      onCancel={confirmDialog.onFalse}
    />
  );

  return (
    <>
      <DashboardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Listar Usuarios"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Usuarios', href: paths.dashboard.users.root },
            { name: 'Listar' },
          ]}
          action={
            <>
              <Button
                onClick={() => refetch()}
                variant="outlined"
                startIcon={
                  <Iconify
                    icon="solar:restart-bold"
                    color="secondary"
                  />
                }
              />
              <Button
                component={RouterLink}
                href={paths.dashboard.users.new}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Crear
              </Button>
            </>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card
          sx={{
            minHeight: 640,
            flexGrow: { md: 1 },
            display: { md: 'flex' },
            height: { xs: 800, md: '1px' },
            flexDirection: { md: 'column' },
          }}
        >
          <DataGrid
            {...toolbarOptions.settings}
            disableRowSelectionOnClick
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={dataFiltered}
            columns={columns}
            loading={isLoading}
            getRowId={(row) => row.collection_id}
            getRowHeight={() => 'auto'}
            pageSizeOptions={[5, 10, 20, { value: -1, label: 'All' }]}
            initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            columnVisibilityModel={columnVisibilityModel}
            onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
            slots={{
              noRowsOverlay: () => <EmptyContent />,
              noResultsOverlay: () => <EmptyContent title="No results found" />,
            }}
            slotProps={{
              columnsManagement: {
                getTogglableColumns: () =>
                  columns
                    .filter((col) => !HIDE_COLUMNS_TOGGLABLE.includes(col.field))
                    .map((col) => col.field),
              },
            }}
            sx={{
              [`& .${gridClasses.cell}`]: {
                display: 'flex',
                alignItems: 'center',
              },
            }}
          />
        </Card>
      </DashboardContent>

      {renderConfirmDialog()}
    </>
  );
}

// ----------------------------------------------------------------------

type UseGetColumnsProps = {
  confirmDialog: {
    onTrue: () => void;
    onFalse: () => void;
  };
  setSelectedRow: (row: IAdminDetails) => void;
};

const useGetColumns = ({ confirmDialog, setSelectedRow }: UseGetColumnsProps) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'photo',
        headerName: 'Foto',
        width: 200,
        renderCell: (params) => <RenderCellUser params={params} />,
      },
      {
        field: 'names',
        headerName: 'Nombres',
        width: 250,
        filterable: false,
        sortable: false,
        renderCell: (params) => {
          return (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Typography variant="body1">
                {params.row.names + ' ' + params.row.last_name}
              </Typography>
              <Typography variant="subtitle2">{params.row.dni}</Typography>
            </div>
          );
        },
      },
      {
        field: 'gender',
        headerName: 'Género',
        filterable: false,
      },
      {
        field: 'phone_number',
        headerName: 'Teléfono',
        filterable: false,
      },
      {
        field: 'address',
        headerName: 'Dirección',
        filterable: false,
      },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        width: 200,
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
      },
      {
        field: 'update_at',
        headerName: 'Fecha de actualización',
        width: 200,
        renderCell: (params) => <RenderCellUpdatedAt params={params} />,
      },
      {
        type: 'actions',
        field: 'actions',
        headerName: 'Acciones',
        width: 64,
        align: 'right',
        headerAlign: 'right',
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        getActions: (params) => [
          <CustomGridActionsCellItem
            showInMenu
            label="Ver"
            icon={<Iconify icon="solar:eye-bold" />}
            onClick={() => dispatch(setSelectedCollection(params.row))}
            href={paths.dashboard.contribution.details(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Editar"
            icon={<Iconify icon="solar:pen-bold" />}
            onClick={() => dispatch(setSelectedCollection(params.row))}
            href={paths.dashboard.contribution.edit(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Eliminar"
            icon={<Iconify icon="solar:trash-bin-trash-bold" />}
            onClick={() => {
              setSelectedRow(params.row);
              confirmDialog.onTrue();
            }}
            style={{ color: theme.vars.palette.error.main }}
          />,
        ],
      },
    ],
    [confirmDialog, theme.vars.palette.error.main]
  );

  return columns;
};

// ----------------------------------------------------------------------

type ApplyFilterProps = {
  inputData: IAdminDetails[];
  filters: IUsersTableFilters;
};

function applyFilter({ inputData, filters }: ApplyFilterProps) {
  const { stock, publish } = filters;

  if (stock.length) {
    inputData = inputData.filter((user) => stock.includes(String(user.dni)));
  }

  if (publish.length) {
    inputData = inputData.filter((user) => publish.includes(String(user.dni)));
  }

  return inputData;
}
