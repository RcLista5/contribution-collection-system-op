'use client';

import type { IContributorItem } from 'src/types/contributor';

import { useTabs } from 'minimal-shared/hooks';
import { varAlpha } from 'minimal-shared/utils';
// import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
// import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
// import { paths } from 'src/routes/paths';

// import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';


// import { ContributorDetailsReview } from '../contributor-details-review';
// import { ContributorDetailsSummary } from '../contributor-details-summary';
// import { ContributorDetailsToolbar } from '../contributor-details-toolbar';
// import { ContributorDetailsCarousel } from '../contributor-details-carousel';
// import { ContributorDetailsDescription } from '../contributor-details-description';

// ----------------------------------------------------------------------

const SUMMARY = [
  {
    title: '100% original',
    description: 'Chocolate bar candy canes ice cream toffee cookie halvah.',
    icon: 'solar:verified-check-bold',
  },
  {
    title: '10 days replacement',
    description: 'Marshmallow biscuit donut dragée fruitcake wafer.',
    icon: 'solar:clock-circle-bold',
  },
  {
    title: 'Year warranty',
    description: 'Cotton candy gingerbread cake I love sugar sweet.',
    icon: 'solar:shield-check-bold',
  },
] as const;

// ----------------------------------------------------------------------

type Props = {
  contributor?: IContributorItem;
};

export function ContributorDetailsView({ contributor }: Props) {
  const tabs = useTabs('description');

  // const [publish, setPublish] = useState('');

  // useEffect(() => {
  //   if (contributor) {
  //     setPublish(contributor?.publish);
  //   }
  // }, [contributor]);

  // const handleChangePublish = useCallback((newValue: string) => {
  //   setPublish(newValue);
  // }, []);

  return (
    <DashboardContent>
      {/* <ContributorDetailsToolbar
        backHref={paths.dashboard.contributor.root}
        liveHref={paths.dashboard.contributor.details(`${contributor?.id}`)}
        editHref={paths.dashboard.contributor.edit(`${contributor?.id}`)}
        publish={publish}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
      />

      <Grid container spacing={{ xs: 3, md: 5, lg: 8 }}>
        <Grid size={{ xs: 12, md: 6, lg: 7 }}>
          <ContributorDetailsCarousel images={contributor?.images ?? []} />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 5 }}>
          {contributor && <ContributorDetailsSummary disableActions contributor={contributor} />}
        </Grid>
      </Grid> */}

      <Box
        sx={{
          gap: 5,
          my: 10,
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(1, 1fr)', md: 'repeat(3, 1fr)' },
        }}
      >
        {SUMMARY.map((item) => (
          <Box key={item.title} sx={{ textAlign: 'center', px: 5 }}>
            <Iconify icon={item.icon} width={32} sx={{ color: 'primary.main' }} />

            <Typography variant="subtitle1" sx={{ mb: 1, mt: 2 }}>
              {item.title}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.description}
            </Typography>
          </Box>
        ))}
      </Box>

      <Card>
        <Tabs
          value={tabs.value}
          onChange={tabs.onChange}
          sx={[
            (theme) => ({
              px: 3,
              boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }),
          ]}
        >
          {[
            { value: 'description', label: 'Description' },
            { value: 'reviews', label: `Reviews (${contributor?.reviews.length})` },
          ].map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {/* {tabs.value === 'description' && (
          <ContributorDetailsDescription description={contributor?.description ?? ''} />
        )}

        {tabs.value === 'reviews' && (
          <ContributorDetailsReview
            ratings={contributor?.ratings ?? []}
            reviews={contributor?.reviews ?? []}
            totalRatings={contributor?.totalRatings ?? 0}
            totalReviews={contributor?.totalReviews ?? 0}
          />
        )} */}
      </Card>
    </DashboardContent>
  );
}
