import type { UseSetStateReturn } from 'minimal-shared/hooks';
import type { IContributorTableFilters } from 'src/types/contributor';
import type { FiltersResultProps } from 'src/components/filters-result';

import { useCallback } from 'react';
import { upperFirst } from 'es-toolkit';

import Chip from '@mui/material/Chip';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = FiltersResultProps & {
  filters: UseSetStateReturn<IContributorTableFilters>;
};

export function ContributorTableFiltersResult({ filters, totalResults, sx }: Props) {
  const { state: currentFilters, setState: updateFilters, resetState: resetFilters } = filters;

  const handleRemoveTypeContributor = useCallback(
    (inputValue: string) => {
      const newValue = currentFilters.contributor_type_description.filter(
        (item) => item !== inputValue
      );

      updateFilters({ contributor_type_description: newValue });
    },
    [updateFilters, currentFilters.contributor_type_description]
  );

  const handleRemoveProvinceResidence = useCallback(
    (inputValue: string) => {
      const newValue = currentFilters.residence_province.filter((item) => item !== inputValue);

      updateFilters({ residence_province: newValue });
    },
    [updateFilters, currentFilters.residence_province]
  );

  return (
    <FiltersResult
      totalResults={totalResults}
      onReset={() => resetFilters()}
      sx={sx}
    >
      <FiltersBlock
        label="Tipo de aportante:"
        isShow={!!currentFilters.contributor_type_description.length}
      >
        {currentFilters.contributor_type_description.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={upperFirst(item)}
            onDelete={() => handleRemoveTypeContributor(item)}
          />
        ))}
      </FiltersBlock>

      <FiltersBlock
        label="Provincia de residencia:"
        isShow={!!currentFilters.residence_province.length}
      >
        {currentFilters.residence_province.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={upperFirst(item)}
            onDelete={() => handleRemoveProvinceResidence(item)}
          />
        ))}
      </FiltersBlock>
    </FiltersResult>
  );
}
