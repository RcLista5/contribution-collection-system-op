'use client';

import type { GridColDef, GridColumnVisibilityModel } from '@mui/x-data-grid';
import type { IContributorDetails, IContributorTableFilters } from 'src/types/contributor';

import { useDispatch } from 'react-redux';
import { useBoolean, useSetState } from 'minimal-shared/hooks';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { esES } from '@mui/x-data-grid/locales';
import BadgeIcon from '@mui/icons-material/Badge';
import { DataGrid, gridClasses } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useContributors, useDeleteContributor } from 'src/hooks/use-cotributors';

import { DashboardContent } from 'src/layouts/dashboard';
import { setContributorData } from 'src/slices/contributor';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { DeletePopup } from 'src/components/pop-up/delete-pop-up';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

import {
  RenderCellContact,
  RenderCellCreatedAt,
  RenderCellBirthDate,
  RenderCellUpdatedAt,
  RenderCellContributor,
  RenderCellAffiliationDate,
} from '../contributor-table-row';

const HIDE_COLUMNS = { category: false };
const HIDE_COLUMNS_TOGGLABLE = ['category', 'actions'];

export function ContributorListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { contributors, contributorsLoading } = useContributors();
  const deleteContributor = useDeleteContributor();
  const [tableData, setTableData] = useState<IContributorDetails[]>(contributors);
  const [selectedRow, setSelectedRow] = useState<IContributorDetails | null>(null);

  const filters = useSetState<IContributorTableFilters>({
    first_name: [],
    last_name: [],
  });

  const [columnVisibilityModel, setColumnVisibilityModel] =
    useState<GridColumnVisibilityModel>(HIDE_COLUMNS);

  useEffect(() => {
    setTableData(contributors);
  }, [contributors]);

  const dataFiltered = applyFilter({
    inputData: tableData,
    filters: filters.state,
  });

  const handleDeleteRow = useCallback(
    async (contributor_id: number) => {
      if (!contributor_id) {
        toast.error('ID inválido para eliminar.');
        return;
      }

      try {
        setTableData((prev) => prev.filter((row) => row.contributor_id !== contributor_id));

        confirmDialog.onFalse();

        if (deleteContributor) {
          await deleteContributor.mutateAsync(contributor_id);
          toast.success('¡Eliminado correctamente!');
        } else {
          toast.error('La acción de eliminación no está disponible.');
        }
      } catch (error: any) {
        toast.error(`Error al eliminar: ${error.message}`);
      }
    },
    [deleteContributor, confirmDialog, setTableData]
  );

  const columns = useGetColumns({ confirmDialog, setSelectedRow });
  const renderConfirmDialog = () => (
    <DeletePopup
      open={confirmDialog.value}
      sectionName="Aportante"
      itemName={`${selectedRow?.first_name ?? ''} ${selectedRow?.last_name ?? ''}`}
      onConfirm={() => handleDeleteRow(selectedRow?.contributor_id ?? 0)}
      onCancel={confirmDialog.onFalse}
    />
  );

  return (
    <>
      <DashboardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Listado de aportantes"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Aportantes', href: paths.dashboard.contributor.root },
            { name: 'Listado' },
          ]}
          action={
            <Button
              component={RouterLink}
              href={paths.dashboard.contributor.new}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              Crear
            </Button>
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
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            disableRowSelectionOnClick
            rows={dataFiltered}
            columns={columns}
            getRowId={(row) => row.contributor_id}
            loading={contributorsLoading}
            getRowHeight={() => 'auto'}
            pageSizeOptions={[5, 10, 20, { value: -1, label: 'All' }]}
            initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            columnVisibilityModel={columnVisibilityModel}
            onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
            // onRowSelectionModelChange={(newSelectionModel) => setSelectedRows(newSelectionModel)}
            slots={{
              noRowsOverlay: () => <EmptyContent />,
              noResultsOverlay: () => <EmptyContent title="Datos no encontrados" />,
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

type UseGetColumnsProps = {
  confirmDialog: {
    onTrue: () => void;
    onFalse: () => void;
  };
  setSelectedRow: (row: IContributorDetails) => void;
};

const useGetColumns = ({ confirmDialog, setSelectedRow }: UseGetColumnsProps) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'contributor_number',
        headerName: 'Número',
        // filterable: false,
        width: 160,
      },
      {
        field: 'name_display',
        headerName: 'Aportante',
        flex: 1,
        minWidth: 220,
        filterable: true,
        renderCell: (params) => (
          <RenderCellContributor
            params={params}
            href={paths.dashboard.contributor.details(params.row.contributor_id)}
          />
        ),
      },
      {
        field: 'contact_display',
        headerName: 'Contacto',
        width: 220,
        renderCell: (params) => <RenderCellContact params={params} />,
      },
      {
        field: 'contributor_type_description',
        headerName: 'Tipo de aportante',
        width: 160,
      },
      {
        field: 'affiliation_date',
        headerName: 'Fecha de afiliación',
        width: 170,
        renderCell: (params) => <RenderCellAffiliationDate params={params} />,
        // filterable: false,
      },
      {
        field: 'birth_date',
        headerName: 'Fecha de nacimiento',
        width: 170,
        renderCell: (params) => <RenderCellBirthDate params={params} />,
        // filterable: false,
      },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        width: 170,
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
      },
      {
        field: 'update_at',
        headerName: 'Fecha de actualización',
        width: 180,
        filterable: false,
        renderCell: (params) => <RenderCellUpdatedAt params={params} />,
      },
      {
        type: 'actions',
        field: 'actions',
        headerName: ' ',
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
            onClick={() => dispatch(setContributorData(params.row))}
            href={paths.dashboard.contributor.details(params.row.contributor_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Editar"
            icon={<Iconify icon="solar:pen-bold" />}
            onClick={() => dispatch(setContributorData(params.row))}
            href={paths.dashboard.contributor.edit(params.row.contributor_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Carnetización"
            icon={<BadgeIcon />}
            onClick={() => dispatch(setContributorData(params.row))}
            href={paths.dashboard.contributor.card(params.row.contributor_id)}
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
    [confirmDialog, theme.vars.palette.error.main, dispatch, setSelectedRow]
  );

  return columns;
};

// ----------------------------------------------------------------------

type ApplyFilterProps = {
  inputData: IContributorDetails[];
  filters: IContributorTableFilters;
};

function applyFilter({ inputData, filters }: ApplyFilterProps) {
  const { first_name, last_name } = filters;

  if (first_name.length) {
    inputData = inputData.filter((contributor) => first_name.includes(contributor.first_name));
  }

  if (last_name.length) {
    inputData = inputData.filter((contributor) => last_name.includes(contributor.last_name));
  }

  return inputData;
}
