import type { SelectChangeEvent } from '@mui/material/Select';
import type { ICollectionTableFilters } from 'src/types/collection';
import type { CustomToolbarSettingsButtonProps } from 'src/components/custom-data-grid';

import dayjs, { type Dayjs } from 'dayjs';
import { useState, useCallback } from 'react';
import { varAlpha } from 'minimal-shared/utils';
import { usePopover, type UseSetStateReturn } from 'minimal-shared/hooks';

import { Menu } from '@mui/material';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
<<<<<<< HEAD
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
=======
import { Toolbar, useGridApiContext } from '@mui/x-data-grid';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

import { ExportIcon } from 'src/theme/core/components/mui-x-data-grid';
>>>>>>> 72090ea4413f608257ae8420690a64709624b823

import { Iconify } from 'src/components/iconify';
import {
  ToolbarContainer,
  ToolbarLeftPanel,
  ToolbarRightPanel,
  ToolbarButtonBase,
  CustomToolbarQuickFilter,
  CustomToolbarFilterButton,
  CustomToolbarColumnsButton,
  CustomToolbarSettingsButton,
} from 'src/components/custom-data-grid';

import { CollectionTableFiltersResult } from './collection-table-filters-result';

// ----------------------------------------------------------------------

type FilterOption = {
  value: string;
  label: string;
};

type Props = CustomToolbarSettingsButtonProps & {
  canReset: boolean;
  filteredResults: number;
  selectedRowCount: number;
  filters: UseSetStateReturn<ICollectionTableFilters>;
  options: {
    institutions: FilterOption[];
    contribution_types: FilterOption[];
    dateRange?: boolean;
  };
  onOpenConfirmDeleteRows: () => void;
  onExportWithHeader?: () => void;
  onExportToExcel?: () => void;
};

export function CollectionTableToolbar({
  options,
  filters,
  canReset,
  filteredResults,
  selectedRowCount,
  onOpenConfirmDeleteRows,
  onExportWithHeader,
  onExportToExcel,
  /********/
  settings,
  onChangeSettings,
}: Props) {
  const { state: currentFilters, setState: updateFilters } = filters;

  const [institution, setInstitution] = useState<string[]>(currentFilters.institution || []);
  const [contribution_type, setContributionType] = useState<string[]>(
    currentFilters.contribution_type || []
  );

  const handleSelect = useCallback(
    (setter: (value: string[]) => void) => (event: SelectChangeEvent<string[]>) => {
      const value = event.target.value;
      const parsedValue = typeof value === 'string' ? value.split(',') : value;

      setter(parsedValue);
    },
    []
  );

  const handleDateChange = useCallback(
    (field: 'startDate' | 'endDate') => (newValue: Dayjs | Date | null) => {
      let dateValue: Date | null = null;

      if (newValue) {
        if (newValue instanceof Date) {
          dateValue = newValue;
        } else {
          dateValue = newValue.toDate();
        }
      }

      updateFilters({
        collection_date: {
          startDate: currentFilters.collection_date?.startDate || null,
          endDate: currentFilters.collection_date?.endDate || null,
          [field]: dateValue,
        },
      });
    },
    [currentFilters.collection_date, updateFilters]
  );

  const renderLeftPanel = () => (
    <>
      <FilterSelect
        label="Tipo de aporte"
        value={contribution_type}
        options={options.contribution_types}
        onChange={handleSelect(setContributionType)}
        onApply={() => updateFilters({ contribution_type })}
      />
      <FilterSelect
        label="Institución"
        value={institution}
        options={options.institutions}
        onChange={handleSelect(setInstitution)}
        onApply={() => updateFilters({ institution })}
      />
      {options.dateRange && (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Fecha inicio"
            value={
              currentFilters.collection_date?.startDate
                ? dayjs(currentFilters.collection_date.startDate)
                : null
            }
            onChange={handleDateChange('startDate')}
            maxDate={
              currentFilters.collection_date?.endDate
                ? dayjs(currentFilters.collection_date.endDate)
                : undefined
            }
            slotProps={{
              textField: {
                size: 'small',
                sx: {
                  flexShrink: 0,
                  width: { xs: 1, md: 200 },
                  '& .MuiPickersInputBase-sectionsContainer': {
                    display: 'flex',
                    alignItems: 'center',
                    lineHeight: '40px',
                  },
                  '& .MuiInputLabel-root': {
                    top: '50%',
                    paddingLeft: 1.5,
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                  },
                  '& .MuiInputLabel-shrink': {
                    top: -8,
                    transform: 'none',
                    fontSize: '0.75rem',
                    display: 'inline',
                  },
                },
              },
            }}
          />
          <DatePicker
            label="Fecha fin"
            value={
              currentFilters.collection_date?.endDate
                ? dayjs(currentFilters.collection_date.endDate)
                : null
            }
            onChange={handleDateChange('endDate')}
            minDate={
              currentFilters.collection_date?.startDate
                ? dayjs(currentFilters.collection_date.startDate)
                : undefined
            }
            slotProps={{
              textField: {
                size: 'small',
                sx: {
                  flexShrink: 0,
                  width: { xs: 1, md: 200 },
                  '& .MuiPickersInputBase-sectionsContainer': {
                    display: 'flex',
                    alignItems: 'center',
                    lineHeight: '40px',
                  },
                  '& .MuiInputLabel-root': {
                    top: '50%',
                    paddingLeft: 1.5,
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                  },
                  '& .MuiInputLabel-shrink': {
                    top: -8,
                    transform: 'none',
                    fontSize: '0.75rem',
                    display: 'inline',
                  },
                },
              },
            }}
          />
        </LocalizationProvider>
      )}
      <CustomToolbarQuickFilter />
    </>
  );
  const apiRef = useGridApiContext();
  const label = apiRef.current.getLocaleText('toolbarExport');
  const { open, anchorEl, onClose, onOpen } = usePopover();
  const renderRightPanel = () => (
    <>
      {!!selectedRowCount && (
        <Button
          size="small"
          color="error"
          startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={onOpenConfirmDeleteRows}
        >
          Delete ({selectedRowCount})
        </Button>
      )}

      <CustomToolbarColumnsButton />
      <CustomToolbarFilterButton />
      <ToolbarButtonBase
        id="export-menu-trigger"
        aria-controls="export-menu"
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={onOpen}
        label={String(label)}
        icon={<ExportIcon />}
      />
      <Menu
        id="export-menu"
        open={open}
        anchorEl={anchorEl}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          list: {
            'aria-labelledby': 'export-menu-trigger',
          },
        }}
      >
        <MenuItem onClick={onExportToExcel}>
          <Iconify
            icon="solar:file-text-bold"
            style={{ marginRight: 8 }}
          />
          Exportar Excel
        </MenuItem>

        <MenuItem onClick={onExportWithHeader}>
          <Iconify
            icon="solar:export-bold"
            style={{ marginRight: 8 }}
          />
          Exportar CSV
        </MenuItem>
      </Menu>
      <CustomToolbarSettingsButton
        settings={settings}
        onChangeSettings={onChangeSettings}
      />
    </>
  );

  return (
    <>
      <Toolbar>
        <ToolbarContainer>
          <ToolbarLeftPanel>{renderLeftPanel()}</ToolbarLeftPanel>
          <ToolbarRightPanel>{renderRightPanel()}</ToolbarRightPanel>
        </ToolbarContainer>
      </Toolbar>

      {canReset && (
        <CollectionTableFiltersResult
          filters={filters}
          totalResults={filteredResults}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}
    </>
  );
}

// ----------------------------------------------------------------------

type FilterSelectProps = {
  readonly label: string;
  readonly value: string[];
  readonly options: FilterOption[];
  readonly onChange: (event: SelectChangeEvent<string[]>) => void;
  readonly onApply: () => void;
};

function FilterSelect({ label, value, options, onChange, onApply }: FilterSelectProps) {
  const id = `filter-${label.toLowerCase()}-select`;

  return (
    <FormControl sx={{ flexShrink: 0, width: { xs: 1, md: 200 } }}>
      <InputLabel htmlFor={id}>{label}</InputLabel>
      <Select
        multiple
        label={label}
        value={value}
        onChange={onChange}
        onClose={onApply}
        renderValue={(selected) => {
          const output = options
            .filter((opt) => selected.includes(opt.value))
            .map((opt) => opt.label);

          return output.join(', ');
        }}
        inputProps={{ id }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
          >
            <Checkbox
              disableRipple
              size="small"
              checked={value.includes(option.value)}
              slotProps={{ input: { id: `${option.value}-checkbox` } }}
            />
            {option.label}
          </MenuItem>
        ))}

        <MenuItem
          onClick={onApply}
          sx={(theme) => ({
            justifyContent: 'center',
            fontWeight: theme.typography.button,
            bgcolor: varAlpha(theme.vars.palette.grey['500Channel'], 0.08),
            border: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
          })}
        >
          Aplicar
        </MenuItem>
      </Select>
    </FormControl>
  );
}
