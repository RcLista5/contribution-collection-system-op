import type { SelectChangeEvent } from '@mui/material/Select';
import type { IContributorTableFilters } from 'src/types/contributor';
import type { CustomToolbarSettingsButtonProps } from 'src/components/custom-data-grid';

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
import { Toolbar, useGridApiContext } from '@mui/x-data-grid';

import { ExportIcon } from 'src/theme/core/components/mui-x-data-grid';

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

import { ContributorTableFiltersResult } from './contributor-table-filters-result';

// ----------------------------------------------------------------------

type FilterOption = {
  value: string;
  label: string;
};

type Props = CustomToolbarSettingsButtonProps & {
  canReset: boolean;
  filteredResults: number;
  selectedRowCount: number;
  filters: UseSetStateReturn<IContributorTableFilters>;
  options: {
    contributor_type_descriptions: FilterOption[];
    residence_provinces: FilterOption[];
  };
  onOpenConfirmDeleteRows: () => void;
  onExportWithHeader?: () => void;
  onExportToExcel?: () => void;
};

export function ContributorTableToolbar({
  options,
  filters,
  canReset,
  filteredResults,
  selectedRowCount,
  onOpenConfirmDeleteRows,
  /********/
  settings,
  onChangeSettings,
  onExportWithHeader,
  onExportToExcel,
}: Props) {
  const { state: currentFilters, setState: updateFilters } = filters;

  const [contributor_type_description, setStock] = useState<string[]>(
    currentFilters.contributor_type_description || []
  );
  const [residence_province, setPublish] = useState<string[]>(
    currentFilters.residence_province || []
  );

  const handleSelect = useCallback(
    (setter: (value: string[]) => void) => (event: SelectChangeEvent<string[]>) => {
      const value = event.target.value;
      const parsedValue = typeof value === 'string' ? value.split(',') : value;

      setter(parsedValue);
    },
    []
  );

  const renderLeftPanel = () => (
    <>
      <FilterSelect
        label="Tipo de aportante"
        value={contributor_type_description}
        options={options.contributor_type_descriptions}
        onChange={handleSelect(setStock)}
        onApply={() => updateFilters({ contributor_type_description })}
      />

      <FilterSelect
        label="Provincia de residencia"
        value={residence_province}
        options={options.residence_provinces}
        onChange={handleSelect(setPublish)}
        onApply={() => updateFilters({ residence_province })}
      />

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
        <ContributorTableFiltersResult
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
  label: string;
  value: string[];
  options: FilterOption[];
  onChange: (event: SelectChangeEvent<string[]>) => void;
  onApply: () => void;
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
