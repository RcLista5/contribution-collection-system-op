import type { UseSetStateReturn } from 'minimal-shared/hooks';
import type { ICollectionTableFilters } from 'src/types/collection';
import type { FiltersResultProps } from 'src/components/filters-result';

import { useCallback } from 'react';
import { upperFirst } from 'es-toolkit';

import Chip from '@mui/material/Chip';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = FiltersResultProps & {
  filters: UseSetStateReturn<ICollectionTableFilters>;
};

export function CollectionTableFiltersResult({ filters, totalResults, sx }: Props) {
  const { state: currentFilters, setState: updateFilters, resetState: resetFilters } = filters;

  const handleRemoveTypeCollection = useCallback(
    (inputValue: string) => {
      const newValue = currentFilters.institution.filter((item) => item !== inputValue);

      updateFilters({ institution: newValue });
    },
    [updateFilters, currentFilters.institution]
  );

  const handleRemoveProvinceResidence = useCallback(
    (inputValue: string) => {
      const newValue = currentFilters.contribution_type.filter((item) => item !== inputValue);

      updateFilters({ contribution_type: newValue });
    },
    [updateFilters, currentFilters.contribution_type]
  );

  return (
    <FiltersResult
      totalResults={totalResults}
      onReset={() => resetFilters()}
      sx={sx}
    >
      <FiltersBlock
        label="Tipo de contribución:"
        isShow={!!currentFilters.contribution_type.length}
      >
        {currentFilters.contribution_type.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={upperFirst(item)}
            onDelete={() => handleRemoveProvinceResidence(item)}
          />
        ))}
      </FiltersBlock>
      <FiltersBlock
        label="Institución:"
        isShow={!!currentFilters.institution.length}
      >
        {currentFilters.institution.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={upperFirst(item)}
            onDelete={() => handleRemoveTypeCollection(item)}
          />
        ))}
      </FiltersBlock>
    </FiltersResult>
  );
}
