import type { IContributorsNames } from 'src/types/collection';

import { useMemo, useState } from 'react';
import match from 'autosuggest-highlight/match';
import parse from 'autosuggest-highlight/parse';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';
import { useContributorsSearch } from 'src/hooks/use-collections';

type Props = {
  onSelect: (contributor: IContributorsNames) => void;
  placeholder?: string;
  searchType: 1 | 2;
};

export function ContributorsAutocomplete({ onSelect, placeholder, searchType }: Props) {
  const [query, setQuery] = useState('');
  const [showList, setShowList] = useState(false);

  const { data: contributors = [], isLoading } = useContributorsSearch(query, searchType);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setShowList(true);
  };

  const handleSelect = (item: IContributorsNames) => {
    onSelect(item);
    setQuery(item.name_text);
    setShowList(false);
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <TextField
        fullWidth
        value={query}
        onChange={handleChange}
        onFocus={() => setShowList(true)}
        onClick={() => setShowList(true)}
        placeholder={placeholder || 'Buscar aportante'}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify
                icon="eva:search-fill"
                width={20}
              />
            </InputAdornment>
          ),
        }}
      />

      {showList && (
        <Paper
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1300,
            maxHeight: 300,
            overflowY: 'auto',
            mt: 0.5,
          }}
        >
          {isLoading && (
            <MenuItem disabled>
              <Box
                component="span"
                sx={{ fontStyle: 'italic' }}
              >
                Cargando...
              </Box>
            </MenuItem>
          )}

          {!isLoading && contributors.length > 0
            ? contributors.map((contributor) => {
                const matches = match(contributor.name_text.toUpperCase(), query.toUpperCase());
                const parts = parse(contributor.name_text.toUpperCase(), matches);

                return (
                  <MenuItem
                    key={contributor.contributor_id}
                    onClick={() => handleSelect(contributor)}
                  >
                    {parts.map((part, index) => (
                      <Box
                        key={`${contributor.contributor_id}-${index}`}
                        component="span"
                        sx={{
                          fontWeight: part.highlight ? 'bold' : 'normal',
                          color: part.highlight ? 'primary.main' : 'text.primary',
                        }}
                      >
                        {part.text}
                      </Box>
                    ))}
                  </MenuItem>
                );
              })
            : !isLoading && (
                <MenuItem disabled>
                  <Box
                    component="span"
                    sx={{ color: 'text.secondary', fontStyle: 'italic' }}
                  >
                    No encontrado
                  </Box>
                </MenuItem>
              )}
        </Paper>
      )}
    </Box>
  );
}
