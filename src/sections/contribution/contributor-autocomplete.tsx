import type { IContributorsNames } from 'src/types/collection';
import { useState, useMemo, useEffect } from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';

import match from 'autosuggest-highlight/match';
import parse from 'autosuggest-highlight/parse';

import { Iconify } from 'src/components/iconify';

type Props = {
  contributors: IContributorsNames[];
  onSelect: (contributor: IContributorsNames) => void;
  placeholder?: string;
};

export function ContributorsAutocomplete({ contributors, onSelect, placeholder }: Readonly<Props>) {
  const [query, setQuery] = useState('');
  const [showList, setShowList] = useState(false);

  const filtered = useMemo(() => {
    if (!query) return contributors;
    return contributors.filter((c) => c.name_text.toLowerCase().includes(query.toLowerCase()));
  }, [contributors, query]);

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
        placeholder={placeholder || 'Buscar contribuidor'}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Iconify
                  icon="eva:search-fill"
                  width={20}
                />
              </InputAdornment>
            ),
          },
        }}
      />

      {showList && (
        <Paper
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 10,
            maxHeight: 300,
            overflowY: 'auto',
            mt: 0.5,
          }}
        >
          {filtered?.length > 0 ? (
            filtered?.map((contributor) => {
              const matches = match(contributor.name_text.toUpperCase(), query);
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
          ) : (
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
