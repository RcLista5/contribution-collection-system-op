import type { UseSetStateReturn } from 'minimal-shared/hooks';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { IContributorTableFilters } from 'src/types/contributor';
import type { CustomToolbarSettingsButtonProps } from 'src/components/custom-data-grid';

import { useState, useCallback } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import { Toolbar } from '@mui/x-data-grid';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

import { Iconify } from 'src/components/iconify';
import {
  ToolbarContainer,
  ToolbarLeftPanel,
  ToolbarRightPanel,
  CustomToolbarQuickFilter,
  CustomToolbarExportButton,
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
      {onExportWithHeader ? (
        <Button
          size="small"
          startIcon={<Iconify icon="solar:export-bold" />}
          onClick={onExportWithHeader}
        >
          Exportar CSV
        </Button>
      ) : (
        <CustomToolbarExportButton />
      )}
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
