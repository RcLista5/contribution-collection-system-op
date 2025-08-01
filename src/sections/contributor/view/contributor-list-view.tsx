'use client';

import type {
  GridColDef,
  GridRowSelectionModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import type { IProvince } from 'src/types/countries';
import type { IContributorDetails, IContributorTableFilters } from 'src/types/contributor';

import ExcelJS from 'exceljs';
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
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';
import { getProvincesByCountry } from 'src/providers/supabase/country-provider';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { DeletePopup } from 'src/components/pop-up/delete-pop-up';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

import { ContributorTableToolbar } from '../contributor-table-toolbar';
import {
  RenderCellContact,
  RenderCellCreatedAt,
  RenderCellBirthDate,
  RenderCellUpdatedAt,
  RenderCellContributor,
  RenderCellAffiliationDate,
} from '../contributor-table-row';

const HIDE_COLUMNS = {
  residence_country: false,
  residence_county: false,
  birth_country: false,
  birth_province: false,
  birth_county: false,
  email: false,
  mobile_number: false,
  address: false,
  full_name: false,
  contributor_dni: false,
  birth_date: false,
  update_at: false,
};

const HIDE_COLUMNS_TOGGLABLE = ['actions'];

export function ContributorListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { contributors, contributorsLoading } = useContributors();
  const deleteContributor = useDeleteContributor();
  const [tableData, setTableData] = useState<IContributorDetails[]>(contributors);
  const [selectedRow, setSelectedRow] = useState<IContributorDetails | null>(null);
  const [selectedRows] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });

  const filters = useSetState<IContributorTableFilters>({
    contributor_type_description: [],
    residence_province: [],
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

  const columns = useGetColumns({ confirmDialog, setSelectedRow });

  // Función personalizada para exportar CSV con encabezado
  const handleExportWithHeader = useCallback(() => {
    const currentDate = new Date().toLocaleDateString('es-ES');

    const header = [
      `Sistema de Recaudación de Aportes`,
      `Reporte de Aportantes`,
      `Fecha de generación: ${currentDate}`,
      `Total de registros: ${dataFiltered.length}`,
      ``,
    ].join('\n');

    const csvContent = convertToCSV(dataFiltered, columns);

    const finalContent = header + '\n' + csvContent;

    downloadCSV(finalContent, `aportantes_${new Date().toISOString().split('T')[0]}.csv`);
  }, [dataFiltered, columns]);

  const convertToCSV = useCallback(
    (data: any[], columns: GridColDef[]) => {
      if (data.length === 0) return '';

      const visibleColumns = columns.filter(
        (col) => col.field !== 'actions' && columnVisibilityModel[col.field] !== false
      );

      const csvHeaders = visibleColumns.map((col) => col.headerName || col.field).join(',');

      const csvRows = data.map((row) =>
        visibleColumns
          .map((col) => {
            const value = row[col.field];
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
              return `"${value.replace(/"/g, '""')}"`;
            }
            return value || '';
          })
          .join(',')
      );

      return [csvHeaders, ...csvRows].join('\n');
    },
    [columnVisibilityModel]
  );

  const downloadCSV = useCallback((content: string, filename: string) => {
    const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset-utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  // Función personalizada para exportar Excel con encabezado
  const handleExportToExcel = useCallback(async () => {
    const currentDate = new Date().toLocaleDateString('es-ES');
    const currentTime = new Date().toLocaleTimeString('es-ES');

    // Filtrar columnas visibles excluyendo acciones
    const visibleColumns = columns.filter(
      (col) => col.field !== 'actions' && columnVisibilityModel[col.field] !== false
    );

    // Crear workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Aportantes');

    // Agregar encabezado personalizado con estilo
    worksheet.addRow(['Sistema de Recaudación de Aportes']);
    worksheet.addRow(['Reporte de Aportantes']);
    worksheet.addRow([`Fecha de generación: ${currentDate}`]);
    worksheet.addRow([`Hora de generación: ${currentTime}`]);
    worksheet.addRow([`Total de registros: ${dataFiltered.length}`]);
    worksheet.addRow([]); // Línea vacía

    // Estilo para el encabezado
    worksheet.getRow(1).font = { bold: true, size: 16 };
    worksheet.getRow(2).font = { bold: true, size: 14 };
    worksheet.getRow(3).font = { italic: true };
    worksheet.getRow(4).font = { italic: true };
    worksheet.getRow(5).font = { italic: true };

    // Agregar encabezados de columnas
    const headers = visibleColumns.map((col) => col.headerName || col.field);
    const headerRow = worksheet.addRow(headers);

    // Estilo para encabezados de columnas
    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFE0E0E0' },
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    // Agregar datos
    dataFiltered.forEach((row) => {
      const rowData = visibleColumns.map((col) => {
        const value = (row as any)[col.field];
        return value || '';
      });
      const dataRow = worksheet.addRow(rowData);

      // Estilo para filas de datos
      dataRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
      });
    });

    // Ajustar ancho de columnas
    visibleColumns.forEach((col, index) => {
      const column = worksheet.getColumn(index + 1);
      column.width = Math.max(col.headerName?.length || 10, 15);
    });

    // Generar archivo
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });

    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `aportantes_${new Date().toISOString().split('T')[0]}.xlsx`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [dataFiltered, columns, columnVisibilityModel]);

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

  const renderConfirmDialog = () => (
    <DeletePopup
      open={confirmDialog.value}
      sectionName="Aportante"
      itemName={`${selectedRow?.first_name ?? ''} ${selectedRow?.last_name ?? ''}`}
      onConfirm={() => handleDeleteRow(selectedRow?.contributor_id ?? 0)}
      onCancel={confirmDialog.onFalse}
    />
  );
  const canReset =
    filters.state.contributor_type_description.length > 0 ||
    filters.state.residence_province.length > 0;

  const [CONTRIBUTOR_TYPE_OPTIONS, setCatalogs] = useState<SelectOption[]>([]);
  const [CONTRIBUTOR_PROVINCE_OPTIONS, setOptions] = useState<SelectOption[]>([]);

  interface SelectOption {
    value: string;
    label: string;
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const provinces: IProvince[] = await getProvincesByCountry(61);
        const formattedOptions = provinces.map((province) => ({
          value: province.name,
          label: province.name,
        }));
        setOptions(formattedOptions);
        const catalogsData = await getCatalogByParents(['TIPO_APORTANTE']);
        const catalogoTypeContributor =
          catalogsData.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTANTE')
            ?.catalogs ?? [];
        const contributorOptions = catalogoTypeContributor.map((catalogs) => ({
          value: catalogs.activity_name,
          label: catalogs.activity_name,
        }));
        setCatalogs(contributorOptions);
      } catch (error) {
        console.error('Error fetching provinces', error);
      }
    }

    fetchData();
  }, []);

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
            <>
              {/* <Button
                variant="outlined"
                startIcon={<Iconify icon="solar:file-text-bold" />}
                onClick={handleExportToExcel}
                sx={{ mr: 1 }}
              >
                Exportar Excel
              </Button> */}
              <Button
                component={RouterLink}
                href={paths.dashboard.contributor.new}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Nuevo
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
              toolbar: () => (
                <ContributorTableToolbar
                  filters={filters}
                  canReset={canReset}
                  filteredResults={dataFiltered.length}
                  selectedRowCount={selectedRows.ids.size}
                  onOpenConfirmDeleteRows={confirmDialog.onTrue}
                  options={{
                    contributor_type_descriptions: CONTRIBUTOR_TYPE_OPTIONS,
                    residence_provinces: CONTRIBUTOR_PROVINCE_OPTIONS,
                  }}
                  /********/
                  settings={toolbarOptions.settings}
                  onChangeSettings={toolbarOptions.onChangeSettings}
                  onExportWithHeader={handleExportWithHeader}
                  onExportToExcel={handleExportToExcel}
                />
              ),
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
        field: 'name_display',
        headerName: 'Aportante',
        flex: 1,
        minWidth: 200,
        filterable: true,
        renderCell: (params) => (
          <RenderCellContributor
            params={params}
            href={paths.dashboard.contributor.details(params.row.contributor_id)}
          />
        ),
      },

      {
        field: 'full_name',
        headerName: 'Nombres',
        minWidth: 220,
      },
      {
        field: 'contributor_dni',
        headerName: 'Dni',
        minWidth: 140,
      },
      {
        field: 'contributor_number',
        headerName: 'Número',
        width: 140,
      },
      {
        field: 'contact_display',
        filterable: false,
        headerName: 'Contacto',
        width: 170,
        renderCell: (params) => <RenderCellContact params={params} />,
      },
      {
        field: 'contributor_type_description',
        headerName: 'Tipo de aportante',
        width: 160,
      },
      {
        field: 'residence_country',
        headerName: 'País de residencia',
        width: 180,
      },
      {
        field: 'residence_province',
        headerName: 'Provincia de residencia',
        width: 180,
      },
      {
        field: 'residence_county',
        headerName: 'Cantón de residencia',
        width: 180,
      },
      {
        field: 'birth_country',
        headerName: 'País de nacimiento',
        width: 180,
      },
      {
        field: 'birth_province',
        headerName: 'Provincia de nacimiento',
        width: 180,
      },
      {
        field: 'birth_county',
        headerName: 'Cantón de nacimiento',
        width: 180,
      },
      {
        field: 'affiliation_date',
        headerName: 'Fecha de registro',
        width: 170,
        renderCell: (params) => <RenderCellAffiliationDate params={params} />,
      },
      {
        field: 'email',
        headerName: 'Correo electrónico',
        width: 150,
      },
      {
        field: 'mobile_number',
        headerName: 'Celular',
        width: 150,
      },

      {
        field: 'address',
        headerName: 'Dirección',
        width: 150,
      },
      {
        field: 'birth_date',
        headerName: 'Fecha de nacimiento',
        width: 170,
        renderCell: (params) => <RenderCellBirthDate params={params} />,
      },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        width: 170,
        filterable: false,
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
        headerName: 'Acciones',
        width: 100,
        align: 'right',
        // headerAlign: 'right',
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
  const { contributor_type_description, residence_province } = filters;

  if (contributor_type_description.length) {
    inputData = inputData.filter((contributor) =>
      contributor_type_description.includes(contributor.contributor_type_description)
    );
  }

  if (residence_province.length) {
    inputData = inputData.filter((contributor) =>
      residence_province.includes(contributor.residence_province)
    );
  }

  return inputData;
}
