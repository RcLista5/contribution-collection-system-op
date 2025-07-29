'use client';

import type {
  GridColDef,
  GridRowSelectionModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import type { ICollectionDetails, ICollectionTableFilters } from 'src/types/collection';

import ExcelJS from 'exceljs';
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

import { useCollections, useDeleteCollection } from 'src/hooks/use-collections';

import { fCurrency } from 'src/utils/format-number';

import { DashboardContent } from 'src/layouts/dashboard';
import { setSelectedCollection } from 'src/slices/collection';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { DeletePopup } from 'src/components/pop-up/delete-pop-up';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useToolbarSettings, CustomGridActionsCellItem } from 'src/components/custom-data-grid';

import { CollectionTableToolbar } from '../collection-table-toolbar';
import {
  RenderPaymentType,
  RenderCellCreatedAt,
  RenderCellUpdatedAt,
  RenderCellCollectionDate,
} from '../collection-table-row';

// ----------------------------------------------------------------------

const HIDE_COLUMNS = {
  bank: false,
  account_number: false,
  economic_activity: false,
  link_deposit: false,
  role: false,
  update_at: false,
};
const HIDE_COLUMNS_TOGGLABLE = ['payment_type'];

// ----------------------------------------------------------------------

export function CollectionListView() {
  const confirmDialog = useBoolean();
  const toolbarOptions = useToolbarSettings();
  const { data: collections, isLoading } = useCollections();
  const deleteCollection = useDeleteCollection();

  const [tableData, setTableData] = useState<ICollectionDetails[]>(collections ?? []);
  const [selectedRow, setSelectedRow] = useState<ICollectionDetails | null>(null);
  const [selectedRows] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });
  const filters = useSetState<ICollectionTableFilters>({
    institution: [],
    contribution_type: [],
    collection_date: {
      startDate: null,
      endDate: null,
    },
  });

  const [CONTRIBUTOR_TYPE_OPTIONS, setCatalogs] = useState<SelectOption[]>([]);
  const [CONTRIBUTOR_PROVINCE_OPTIONS, setOptions] = useState<SelectOption[]>([]);

  interface SelectOption {
    value: string;
    label: string;
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const catalogsData = await getCatalogByParents(['EMPRESA_INSTITUCION', 'TIPO_APORTE']);
        const catalogoInstitution =
          catalogsData.find((item) => item.parent_activity_mnemonic == 'EMPRESA_INSTITUCION')
            ?.catalogs ?? [];
        const institutionOptions = catalogoInstitution.map((catalogs) => ({
          value: catalogs.activity_name,
          label: catalogs.activity_name,
        }));
        setCatalogs(institutionOptions);
        const catalogoTypeContribution =
          catalogsData.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTE')?.catalogs ??
          [];
        const contributionOptions = catalogoTypeContribution.map((catalogs) => ({
          value: catalogs.activity_name,
          label: catalogs.activity_name,
        }));
        setOptions(contributionOptions);
      } catch (error) {
        console.error('Error fetching provinces', error);
      }
    }

    fetchData();
  }, []);

  const [columnVisibilityModel, setColumnVisibilityModel] =
    useState<GridColumnVisibilityModel>(HIDE_COLUMNS);

  useEffect(() => {
    setTableData(collections ?? []);
  }, [collections]);

  const dataFiltered = applyFilter({
    inputData: tableData,
    filters: filters.state,
  });

  const processDataForExport = useCallback((data: ICollectionDetails[]) => {
    return data.map((item) => ({
      ...item,
      contributor_name: item.contributor?.full_name || '',
      contributor_dni: item.contributor?.dni || '',
      contributor_id_export: item.contributor?.id || '',
    }));
  }, []);

  const dataProcessed = processDataForExport(dataFiltered);

  const columns = useGetColumns({ confirmDialog, setSelectedRow });

  const handleExportWithHeader = useCallback(() => {
    const currentDate = new Date().toLocaleDateString('es-ES');

    const header = [
      `Sistema de Recaudación de Aportes`,
      `Reporte de Contribuciones`,
      `Fecha de generación: ${currentDate}`,
      `Total de registros: ${dataProcessed.length}`,
      ``,
    ].join('\n');

    const csvContent = convertToCSV(dataProcessed, columns);

    const finalContent = header + '\n' + csvContent;

    downloadCSV(finalContent, `aportes_${new Date().toISOString().split('T')[0]}.csv`);
  }, [dataProcessed, columns]);

  const convertToCSV = (data: any[], columns: GridColDef[]) => {
    if (data.length === 0) return '';

    const visibleColumns = columns.filter(
      (col) =>
        col.field !== 'actions' &&
        !['contributor', 'contributor_id_export'].includes(col.field) &&
        columnVisibilityModel[col.field] !== false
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
  };

  const downloadCSV = (content: string, filename: string) => {
    const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Función personalizada para exportar Excel con encabezado
  const handleExportToExcel = useCallback(async () => {
    const currentDate = new Date().toLocaleDateString('es-ES');
    const currentTime = new Date().toLocaleTimeString('es-ES');

    // Filtrar columnas visibles excluyendo acciones
    const visibleColumns = columns.filter(
      (col) =>
        col.field !== 'actions' &&
        !['contributor', 'contributor_id_export'].includes(col.field) &&
        columnVisibilityModel[col.field] !== false
    );

    // Crear workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Contribuciones');

    // Agregar encabezado personalizado con estilo
    worksheet.addRow(['Sistema de Gestión de Aportes']);
    worksheet.addRow(['Reporte de Contribuciones']);
    worksheet.addRow([`Fecha de generación: ${currentDate}`]);
    worksheet.addRow([`Hora de generación: ${currentTime}`]);
    worksheet.addRow([`Total de registros: ${dataProcessed.length}`]);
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
        fgColor: { argb: 'FFE0E0E0' }
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });

    // Agregar datos
    dataProcessed.forEach((row) => {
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
          right: { style: 'thin' }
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
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `contribuciones_${new Date().toISOString().split('T')[0]}.xlsx`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [dataProcessed, columns, columnVisibilityModel]);
  const handleDeleteRow = useCallback(
    async (collection_id: number) => {
      if (!collection_id) {
        toast.error('ID inválido para eliminar.');
        return;
      }

      try {
        setTableData((prev) => prev.filter((row) => row.collection_id !== collection_id));

        confirmDialog.onFalse();

        if (deleteCollection) {
          await deleteCollection.mutateAsync(collection_id);
          toast.success('¡Eliminado correctamente!');
        } else {
          toast.error('La acción de eliminación no está disponible.');
        }
      } catch (error: any) {
        toast.error(`Error al eliminar: ${error.message}`);
      }
    },
    [deleteCollection, confirmDialog, setTableData]
  );

  const renderConfirmDialog = () => (
    <DeletePopup
      open={confirmDialog.value}
      sectionName="Aportes"
      itemName={`Depósito ${selectedRow?.deposit_number ?? ''}`}
      onConfirm={() => handleDeleteRow(selectedRow?.collection_id ?? 0)}
      onCancel={confirmDialog.onFalse}
    />
  );
  const canReset = Boolean(
    filters.state.institution.length > 0 ||
      filters.state.contribution_type.length > 0 ||
      filters.state.collection_date?.startDate ||
      filters.state.collection_date?.endDate
  );
  return (
    <>
      <DashboardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Listar de aportes"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Aportes', href: paths.dashboard.contribution.root },
            { name: 'Listado' },
          ]}
          action={
            <>
              <Button
                variant="outlined"
                startIcon={<Iconify icon="solar:file-text-bold" />}
                onClick={handleExportToExcel}
                sx={{ mr: 1 }}
              >
                Exportar Excel
              </Button>
              <Button
                component={RouterLink}
                href={paths.dashboard.contribution.new}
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
            disableRowSelectionOnClick
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={dataProcessed}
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
              toolbar: () => (
                <CollectionTableToolbar
                  filters={filters}
                  canReset={canReset}
                  filteredResults={dataProcessed.length}
                  selectedRowCount={selectedRows.ids.size}
                  onOpenConfirmDeleteRows={confirmDialog.onTrue}
                  options={{
                    institutions: CONTRIBUTOR_TYPE_OPTIONS,
                    contribution_types: CONTRIBUTOR_PROVINCE_OPTIONS,
                    dateRange: true,
                  }}
                  /********/
                  settings={toolbarOptions.settings}
                  onChangeSettings={toolbarOptions.onChangeSettings}
                  onExportWithHeader={handleExportWithHeader}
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

// ----------------------------------------------------------------------

type UseGetColumnsProps = {
  confirmDialog: {
    onTrue: () => void;
    onFalse: () => void;
  };
  setSelectedRow: (row: ICollectionDetails) => void;
};

const useGetColumns = ({ confirmDialog, setSelectedRow }: UseGetColumnsProps) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const columns: GridColDef[] = useMemo(
    () => [
      // {
      //   field: 'contributor',
      //   headerName: 'Aportante',
      //   flex: 1,
      //   minWidth: 150,
      //   filterable: false,
      //   sortable: false,
      //   renderCell: (params) => {
      //     const contributor = params.value;
      //     if (!contributor) return '';

      //     return (
      //       <>
      //         <Link
      //           component={RouterLink}
      //           href={paths.dashboard.contributor.details(contributor.id)}
      //           onClick={async () => {
      //             const detail = await getContributorById(contributor.id ?? 80427);
      //             dispatch(setContributorData(detail));
      //           }}
      //           color="inherit"
      //         >
      //           {contributor.full_name}
      //         </Link>
      //         <Typography variant="subtitle2">{contributor.dni}</Typography>
      //       </>
      //     );
      //   },
      // },
      {
        field: 'contributor_name',
        headerName: 'Nombre Aportante',
        width: 200,
      },
      {
        field: 'contributor_dni',
        headerName: 'DNI Aportante',
        width: 120,
      },
      {
        field: 'contribution_number',
        headerName: 'Número de aporte',
        minWidth: 140,
      },
      {
        field: 'reference_crca',
        headerName: 'N° CCA',
        minWidth: 100,
      },
      {
        field: 'reference_cing',
        headerName: 'N° Ingreso',
        minWidth: 100,
      },
      {
        field: 'contribution_amount',
        headerName: 'Valor del aporte',
        minWidth: 130,
        renderCell: (params) =>
          fCurrency(params.value, { currency: 'USD', minimumFractionDigits: 2 }),
      },
      {
        field: 'collection_date',
        headerName: 'Fecha del aporte',
        width: 140,
        renderCell: (params) => <RenderCellCollectionDate params={params} />,
      },
      {
        field: 'payment_type',
        headerName: 'Tipo de pago',
        minWidth: 120,
        renderCell: (params) => <RenderPaymentType params={params} />,
      },
      {
        field: 'bank',
        headerName: 'Banco',
        minWidth: 150,
      },
      {
        field: 'account_number',
        headerName: 'N° Cuenta',
        minWidth: 120,
      },

      {
        field: 'deposit_number',
        headerName: 'N° Depósito',
        minWidth: 120,
      },
      {
        field: 'contribution_type',
        headerName: 'Tipo de contribución',
        width: 160,
      },
      {
        field: 'economic_activity',
        headerName: 'Actividad Económica',
        minWidth: 140,
      },
      {
        field: 'institution',
        headerName: 'Institución',
        minWidth: 140,
      },
      {
        field: 'role',
        headerName: 'Cargo',
        minWidth: 140,
      },
      {
        field: 'link_deposit',
        headerName: 'Link',
        minWidth: 250,
      },
      {
        field: 'created_at',
        headerName: 'Fecha de creación',
        width: 140,
        renderCell: (params) => <RenderCellCreatedAt params={params} />,
      },
      {
        field: 'update_at',
        headerName: 'Fecha de actualización',
        width: 140,
        renderCell: (params) => <RenderCellUpdatedAt params={params} />,
      },
      {
        type: 'actions',
        field: 'actions',
        headerName: 'Acciones',
        width: 100,
        align: 'right',
        headerAlign: 'right',
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        getActions: (params) => [
          <CustomGridActionsCellItem
            key="view"
            showInMenu
            label="Ver"
            icon={<Iconify icon="solar:eye-bold" />}
            onClick={() => dispatch(setSelectedCollection(params.row))}
            href={paths.dashboard.contribution.details(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            key="edit"
            showInMenu
            label="Editar"
            icon={<Iconify icon="solar:pen-bold" />}
            onClick={() => dispatch(setSelectedCollection(params.row))}
            href={paths.dashboard.contribution.edit(params.row.collection_id)}
          />,
          <CustomGridActionsCellItem
            key="delete"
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
  inputData: ICollectionDetails[];
  filters: ICollectionTableFilters;
};

function applyFilter({ inputData, filters }: ApplyFilterProps) {
  const { institution, contribution_type, collection_date } = filters;

  if (institution.length) {
    inputData = inputData.filter((collection) =>
      institution.includes(String(collection.institution))
    );
  }

  if (contribution_type.length) {
    inputData = inputData.filter((collection) =>
      contribution_type.includes(String(collection.contribution_type))
    );
  }

  if (collection_date?.startDate || collection_date?.endDate) {
    console.log('Filtros de fecha activos:', {
      startDate: collection_date?.startDate,
      endDate: collection_date?.endDate,
    });

    inputData = inputData.filter((collection, index) => {
      const collectionDateStr = collection.collection_date;

      if (index < 3) {
        console.log(`Registro ${index}:`, {
          original: collectionDateStr,
          type: typeof collectionDateStr,
        });
      }

      const dateToString = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      if (collection_date.startDate && collection_date.endDate) {
        const startDateStr = dateToString(new Date(collection_date.startDate));
        const endDateStr = dateToString(new Date(collection_date.endDate));

        const isInRange = collectionDateStr >= startDateStr && collectionDateStr <= endDateStr;

        if (index < 3) {
          console.log(`Comparación registro ${index}:`, {
            collectionDate: collectionDateStr,
            startDate: startDateStr,
            endDate: endDateStr,
            isInRange,
            comparison: {
              'collection >= start': collectionDateStr >= startDateStr,
              'collection <= end': collectionDateStr <= endDateStr,
            },
          });
        }

        return isInRange;
      }

      if (collection_date.startDate) {
        const startDateStr = dateToString(new Date(collection_date.startDate));
        const isValid = collectionDateStr >= startDateStr;

        if (index < 3) {
          console.log(`Comparación desde ${index}:`, {
            collectionDate: collectionDateStr,
            startDate: startDateStr,
            isValid,
          });
        }

        return isValid;
      }

      if (collection_date.endDate) {
        const endDateStr = dateToString(new Date(collection_date.endDate));
        const isValid = collectionDateStr <= endDateStr;

        if (index < 3) {
          console.log(`Comparación hasta ${index}:`, {
            collectionDate: collectionDateStr,
            endDate: endDateStr,
            isValid,
          });
        }

        return isValid;
      }

      return true;
    });
  }

  return inputData;
}
