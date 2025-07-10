'use client';

import type {
  GridColDef,
  GridRowSelectionModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import type { IContributorDetails, IContributorTableFilters } from 'src/types/contributor';
// import type { IContributorDetails } from 'src/providers/supabase/contributor-provider';

import { useDispatch } from 'react-redux';
import { useBoolean, useSetState } from 'minimal-shared/hooks';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { DataGrid, gridClasses } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';
import { setContributorData } from 'src/slices/contributor';
import { useGetContributors } from 'src/actions/contributor';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

// import { ContributorTableToolbar } from '../contributor-table-toolbar';
import { RenderCellCreatedAt, RenderCellContributor } from '../contributor-table-row';

// ----------------------------------------------------------------------

const PUBLISH_OPTIONS = [
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
];

const HIDE_COLUMNS = { category: false };
const HIDE_COLUMNS_TOGGLABLE = ['category', 'actions'];

// ----------------------------------------------------------------------

export function ContributorListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { contributors, contributorsLoading } = useGetContributors();
  const [tableData, setTableData] = useState<IContributorDetails[]>(contributors);
  const [selectedRows, setSelectedRows] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });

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

  const handleDeleteRow = useCallback((id: number) => {
    setTableData((prev) => prev.filter((row) => row.contributor_id !== id));
    toast.success('Delete success!');
  }, []);

  const handleDeleteRows = useCallback(() => {
    setTableData((prev) => prev.filter((row) => !selectedRows.ids.has(row.contributor_id)));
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
          heading="List"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Contributor', href: paths.dashboard.contributor.root },
            { name: 'List' },
          ]}
          action={
            <Button
              component={RouterLink}
              href={paths.dashboard.contributor.new}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              Añadir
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
            rows={dataFiltered}
            columns={columns}
            getRowId={(row) => row.contributor_id}
            loading={contributorsLoading}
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
              //   <ContributorTableToolbar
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
  onDeleteRow: (id: number) => void;
};

const useGetColumns = ({ onDeleteRow }: UseGetColumnsProps) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'contributor_number',
        headerName: 'Número',
        filterable: false,
        minWidth: 150,
      },
      {
        field: 'first_name',
        headerName: 'Aportante',
        flex: 1,
        minWidth: 200,
        hideable: false,
        renderCell: (params) => (
          <RenderCellContributor
            params={params}
            href={paths.dashboard.contributor.details(params.row.contributor_id)}
          />
        ),
      },
      {
        field: 'contributor_type_description',
        headerName: 'Tipo de aportante',
        width: 160,
        filterable: false,
      },

      {
        field: 'affiliation_year',
        headerName: 'Año',
      },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        width: 120,
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
      },
      {
        field: 'update_at',
        headerName: 'Fecha de actualización',
        width: 120,
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
      },
      // {
      //   field: 'inventoryType',
      //   headerName: 'Stock',
      //   width: 160,
      //   type: 'singleSelect',
      //   filterable: false,
      //   valueOptions: PRODUCT_STOCK_OPTIONS,
      //   renderCell: (params) => <RenderCellStock params={params} />,
      // },
      // {
      //   field: 'price',
      //   headerName: 'Price',
      //   width: 120,
      //   editable: true,
      //   renderCell: (params) => <RenderCellPrice params={params} />,
      // },
      // {
      //   field: 'publish',
      //   headerName: 'Publish',
      //   width: 120,
      //   type: 'singleSelect',
      //   editable: true,
      //   filterable: false,
      //   valueOptions: PUBLISH_OPTIONS,
      //   renderCell: (params) => <RenderCellPublish params={params} />,
      // },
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
            label="Eliminar"
            icon={<Iconify icon="solar:trash-bin-trash-bold" />}
            onClick={() => onDeleteRow(params.row.contributor_id)}
            style={{ color: theme.vars.palette.error.main }}
          />,
        ],
      },
    ],
    [onDeleteRow, theme.vars.palette.error.main, dispatch]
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
