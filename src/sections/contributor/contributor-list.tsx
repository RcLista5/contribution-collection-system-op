import type { BoxProps } from '@mui/material/Box';
import type { IContributorItem } from 'src/types/contributor';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { paths } from 'src/routes/paths';

import { ContributorItem } from './contributor-item';
import { ContributorItemSkeleton } from './contributor-skeleton';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  loading?: boolean;
  contributors: IContributorItem[];
};

export function ContributorList({ contributors, loading, sx, ...other }: Props) {
  const renderLoading = () => <ContributorItemSkeleton />;

  const renderList = () =>
    contributors.map((contributor) => (
      <ContributorItem
        key={contributor.id}
        contributor={contributor}
        detailsHref={paths.contributor.details(contributor.id)}
      />
    ));

  return (
    <>
      <Box
        sx={[
          {
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
        {...other}
      >
        {loading ? renderLoading() : renderList()}
      </Box>

      {contributors.length > 8 && (
        <Pagination
          count={8}
          sx={{
            mt: { xs: 5, md: 8 },
            [`& .${paginationClasses.ul}`]: { justifyContent: 'center' },
          }}
        />
      )}
    </>
  );
}
