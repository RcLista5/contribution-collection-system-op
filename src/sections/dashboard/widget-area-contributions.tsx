import type { CardProps } from '@mui/material/Card';
import type { ChartOptions } from 'src/components/chart';

import { useState, useCallback } from 'react';

import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { fCurrency } from 'src/utils/format-number';

import { Chart, useChart, ChartSelect, ChartLegends } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = CardProps & {
  title?: string;
  subheader?: string;
  chart: {
    colors?: string[];
    categories: string[];
    series: {
      name: string;
      percentage?: number;
      data: {
        name: string;
        summary: number;
        data: number[];
      }[];
    }[];
    options?: ChartOptions;
  };
};

export function WidgetAreaContributions({ title, subheader, chart, sx, ...other }: Props) {
  const theme = useTheme();

  const [selectedSeries, setSelectedSeries] = useState(new Date().getFullYear().toString());

  const chartColors = chart.colors ?? [
    theme.palette.primary.main,
    theme.palette.primary.light,
    theme.palette.primary.dark,

    theme.palette.secondary.main,
    theme.palette.secondary.light,
    theme.palette.secondary.dark,

    theme.palette.success.main,
    theme.palette.success.light,
    theme.palette.success.dark,

    theme.palette.warning.main,
    theme.palette.warning.light,
    theme.palette.warning.dark,

    theme.palette.info.main,
    theme.palette.info.light,
    theme.palette.info.dark,

    theme.palette.error.main,
    theme.palette.error.light,
    theme.palette.error.dark,
    '#7e57c2', // purple
    '#26a69a', // teal
    '#f06292', // pink
    '#ff8f00', // amber
    theme.palette.grey[400],
    theme.palette.grey[600],
  ];
  const chartOptions = useChart({
    chart: { stacked: true },
    colors: chartColors,
    stroke: { width: 0 },
    xaxis: { categories: chart.categories },
    tooltip: { y: { formatter: (value: number) => fCurrency(value) } },
    plotOptions: { bar: { columnWidth: '40%' } },
    ...chart.options,
  });

  const handleChangeSeries = useCallback((newValue: string) => {
    setSelectedSeries(newValue);
  }, []);

  // const currentSeries = chart.series.find((i) => i.name === selectedSeries);
  // const currentSeries = chart.series.find((i) => i.name === selectedSeries) ?? {
  //   name: selectedSeries,
  //   percentage: 0,
  //   data: [],
  // };

  // const currentSeries =
  //   Array.isArray(chart.series) && chart.series.length > 0
  //     ? (chart.series.find((i) => i.name === selectedSeries) ?? {
  //         name: selectedSeries,
  //         percentage: 0,
  //         data: [],
  //       })
  //     : {
  //         name: selectedSeries,
  //         percentage: 0,
  //         data: [],
  //       };

  const seriesArray = Array.isArray(chart.series) ? chart.series : [];
  const currentSeries = seriesArray.find((i) => i.name === selectedSeries) ?? {
    name: selectedSeries,
    percentage: 0,
    data: [],
  };

  return (
    <Card
      sx={sx}
      {...other}
    >
      <CardHeader
        title={title}
        subheader={`(${(currentSeries?.percentage ?? 0) >= 0 ? '+' : ''}${currentSeries?.percentage ?? 0}%) que el año pasado`}
        // subheader={`(+${currentSeries?.percentage}%) que el año pasado`}
        action={
          <ChartSelect
            options={seriesArray.map((item) => item.name)}
            value={selectedSeries}
            onChange={handleChangeSeries}
          />
        }
        sx={{ mb: 3 }}
      />

      <ChartLegends
        colors={chartOptions?.colors}
        labels={currentSeries?.data.map((item) => item.name)}
        values={currentSeries?.data.map((item) => fCurrency(item.summary))}
        sx={{ px: 3, gap: 3 }}
      />

      <Chart
        key={selectedSeries}
        type="bar"
        series={currentSeries?.data}
        options={chartOptions}
        slotProps={{ loading: { p: 2.5 } }}
        sx={{
          pl: 1,
          py: 2.5,
          pr: 2.5,
          height: 320,
        }}
      />
    </Card>
  );
}
