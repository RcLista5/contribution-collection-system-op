'use client';

import type {
  GridColDef,
  GridRowSelectionModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import type { ICollectionTableFilters, ICollectionGrid } from 'src/types/collection';

import { useBoolean, useSetState } from 'minimal-shared/hooks';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { esES } from '@mui/x-data-grid/locales';
import { DataGrid, gridClasses } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { PRODUCT_STOCK_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { useCollections } from 'src/hooks/use-collections';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

import { RenderCellCreatedAt } from '../collection-table-row';
import { Typography } from '@mui/material';

// ----------------------------------------------------------------------

const PUBLISH_OPTIONS = [
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
];

const HIDE_COLUMNS = { category: false };
const HIDE_COLUMNS_TOGGLABLE = ['category', 'actions'];

// ----------------------------------------------------------------------

export function CollectionListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { data: collections, isLoading } = useCollections();

  console.log('collection', collections);
  const [tableData, setTableData] = useState<ICollectionGrid[]>(collections ?? []);
  const [selectedRows, setSelectedRows] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });

  const filters = useSetState<ICollectionTableFilters>({
    publish: [],
    stock: [],
  });

  const [columnVisibilityModel, setColumnVisibilityModel] =
    useState<GridColumnVisibilityModel>(HIDE_COLUMNS);

  useEffect(() => {
    setTableData(collections ?? []);
  }, [collections]);

  const dataFiltered = applyFilter({
    inputData: tableData,
    filters: filters.state,
  });

  const handleDeleteRow = useCallback((collection_id: number) => {
    setTableData((prev) => prev.filter((row) => row.collection_id !== collection_id));
    toast.success('Delete success!');
  }, []);

  const handleDeleteRows = useCallback(() => {
    setTableData((prev) => prev.filter((row) => !selectedRows.ids.has(row.collection_id)));
    toast.success('Delete success!');
  }, [selectedRows.ids]);

  const columns = useGetColumns({ onDeleteRow: handleDeleteRow });

  const renderConfirmDialog = () => (
    <ConfirmDialog
      open={confirmDialog.value}
      onClose={confirmDialog.onFalse}
      title="Delete"
      content={
        <>
          Are you sure want to delete <strong> {selectedRows.ids.size} </strong> items?
        </>
      }
      action={
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            handleDeleteRows();
            confirmDialog.onFalse();
          }}
        >
          Delete
        </Button>
      }
    />
  );

  return (
    <>
      <DashboardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Listar Aportes"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Aportes', href: paths.dashboard.contribution.root },
            { name: 'Listar' },
          ]}
          action={
            <Button
              component={RouterLink}
              href={paths.dashboard.contribution.new}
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
            checkboxSelection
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
            onRowSelectionModelChange={(newSelectionModel) => setSelectedRows(newSelectionModel)}
            slots={{
              noRowsOverlay: () => <EmptyContent />,
              noResultsOverlay: () => <EmptyContent title="No results found" />,
              // toolbar: () => (
              //   <CollectionTableToolbar
              //     filters={filters}
              //     canReset={canReset}
              //     filteredResults={dataFiltered.length}
              //     selectedRowCount={selectedRows.ids.size}
              //     onOpenConfirmDeleteRows={confirmDialog.onTrue}
              //     options={{ stocks: PRODUCT_STOCK_OPTIONS, publishs: PUBLISH_OPTIONS }}
              //     /********/
              //     settings={toolbarOptions.settings}
              //     onChangeSettings={toolbarOptions.onChangeSettings}
              //   />
              // ),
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
  onDeleteRow: (collection_id: number) => void;
};

const useGetColumns = ({ onDeleteRow }: UseGetColumnsProps) => {
  const theme = useTheme();

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'contributor',
        headerName: 'Aportante',
        width: 250,
        filterable: false,
        sortable: false,
        renderCell: (params) => {
          const contributor = params.value;
          if (!contributor) return '';

          return (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Typography variant="body1">{contributor.full_name}</Typography>
              <Typography variant="subtitle2">{contributor.dni}</Typography>
            </div>
          );
        },
      },
      {
        field: 'deposit_number',
        headerName: 'N° Deposito',
        filterable: false,
      },
      {
        field: 'reference_crca',
        headerName: 'N° CRCA',
        filterable: false,
      },
      {
        field: 'reference_cing',
        headerName: 'N° Ingreso',
        filterable: false,
      },
      {
        field: 'payment_type',
        headerName: 'Tipo de pago',
        filterable: false,
      },
      {
        field: 'contribution_type',
        headerName: 'Tipo de contribución',
        filterable: false,
      },
      {
        field: 'economic_activity',
        headerName: 'Actividad Económica',
        filterable: false,
      },
      {
        field: 'institution',
        headerName: 'Institución',
        filterable: false,
      },
      {
        field: 'role',
        headerName: 'Cargo',
        filterable: false,
      },
      // {
      //   field: 'reference_cing',
      //   headerName: 'N° Ingreso',
      //   flex: 1,
      //   minWidth: 360,
      //   hideable: false,
      //   renderCell: (params) => (
      //     <RenderCellCollection
      //       params={params}
      //       href={paths.dashboard.contribution.edit(params.row.collection_id)}
      //     />
      //   ),
      // },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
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
            label="View"
            icon={<Iconify icon="solar:eye-bold" />}
            href={paths.dashboard.contribution.edit(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Edit"
            icon={<Iconify icon="solar:pen-bold" />}
            href={paths.dashboard.contribution.edit(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            showInMenu
            label="Delete"
            icon={<Iconify icon="solar:trash-bin-trash-bold" />}
            onClick={() => onDeleteRow(params.row.collection_id)}
            style={{ color: theme.vars.palette.error.main }}
          />,
        ],
      },
    ],
    [onDeleteRow, theme.vars.palette.error.main]
  );

  return columns;
};

// ----------------------------------------------------------------------

type ApplyFilterProps = {
  inputData: ICollectionGrid[];
  filters: ICollectionTableFilters;
};

function applyFilter({ inputData, filters }: ApplyFilterProps) {
  const { stock, publish } = filters;

  if (stock.length) {
    inputData = inputData.filter((collection) =>
      stock.includes(String(collection.contribution_amount))
    );
  }

  if (publish.length) {
    inputData = inputData.filter((collection) =>
      publish.includes(String(collection.contribution_amount))
    );
  }

  return inputData;
}
