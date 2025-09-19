import type { ChartProps } from './types';

import { lazy, Suspense } from 'react';
import { useIsClient } from 'minimal-shared/hooks';
import { mergeClasses } from 'minimal-shared/utils';

import { styled } from '@mui/material/styles';

import { chartClasses } from './classes';
import { ChartLoading } from './components';
import { ChartErrorBoundary } from './error-boundary';

// ----------------------------------------------------------------------

const LazyChart = lazy(() =>
  import('react-apexcharts').then((module) => ({ default: module.default }))
);

// Wrapper que captura errores de ApexCharts
const SafeApexChart = ({ type, series, options, width, height }: any) => {
  try {
    return (
      <LazyChart
        type={type}
        series={series}
        options={options}
        width={width}
        height={height}
      />
    );
  } catch (error) {
    console.error('ApexChart render error:', error);
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f44336',
          fontSize: '14px',
          border: '1px dashed #f44336',
          borderRadius: '4px',
        }}
      >
        Error al cargar el gráfico
      </div>
    );
  }
};

export function Chart({ type, series, options, slotProps, className, sx, ...other }: ChartProps) {
  const isClient = useIsClient();

  const renderFallback = () => (
    <ChartLoading
      type={type}
      sx={slotProps?.loading}
    />
  );

  // Validación ultra-robusta que maneja todos los casos edge
  const createSafeChartData = () => {
    try {
      // Validar series
      const safeSeries = (() => {
        if (!series || !Array.isArray(series)) {
          console.warn('Chart: Invalid series, using default empty array');
          return [{ data: [] }];
        }

        if (series.length === 0) {
          console.warn('Chart: Empty series array, using default');
          return [{ data: [] }];
        }

        return series.map((serie, index) => {
          if (!serie || typeof serie !== 'object') {
            console.warn(`Chart: Serie ${index} is invalid, using default`);
            return { data: [] };
          }

          // Validar data de la serie
          let serieData: any[] = [];
          if (Array.isArray(serie.data)) {
            serieData = serie.data.filter((item) => {
              // Eliminar null/undefined
              if (item === null || item === undefined) return false;

              // Para números simples
              if (typeof item === 'number') {
                return !isNaN(item) && isFinite(item);
              }

              // Para arrays [x, y]
              if (Array.isArray(item)) {
                return (
                  item.length >= 2 &&
                  item.every(
                    (val) =>
                      val !== null &&
                      val !== undefined &&
                      !isNaN(Number(val)) &&
                      isFinite(Number(val))
                  )
                );
              }

              // Para objetos {x, y}
              if (typeof item === 'object') {
                const values = Object.values(item);
                return values.every((val) => val !== null && val !== undefined);
              }

              return true;
            });
          }

          return {
            name: serie.name || `Serie ${index + 1}`,
            data: serieData,
            type: serie.type || undefined,
            ...Object.fromEntries(
              Object.entries(serie).filter(
                ([key, value]) =>
                  key !== 'data' && key !== 'name' && value !== null && value !== undefined
              )
            ),
          };
        });
      })();

      // Validar options de manera profunda
      const safeOptions = (() => {
        if (!options || typeof options !== 'object') {
          return {
            chart: { type: type || 'line' },
            dataLabels: { enabled: false },
            stroke: { width: 2 },
          };
        }

        // Crear una copia limpia de las opciones
        const cleanOptions = JSON.parse(JSON.stringify(options));

        // Limpiar recursivamente cualquier valor null
        const cleanObject = (obj: any): any => {
          if (obj === null || obj === undefined) return undefined;
          if (typeof obj !== 'object') return obj;
          if (Array.isArray(obj)) {
            return obj.filter((item) => item !== null && item !== undefined).map(cleanObject);
          }

          const cleaned: any = {};
          for (const [key, value] of Object.entries(obj)) {
            if (value !== null && value !== undefined) {
              cleaned[key] = cleanObject(value);
            }
          }
          return cleaned;
        };

        return cleanObject(cleanOptions);
      })();

      // Verificar que tenemos datos válidos para renderizar
      const hasValidData = safeSeries.some(
        (serie) => Array.isArray(serie.data) && serie.data.length > 0
      );

      return { safeSeries, safeOptions, hasValidData };
    } catch (error) {
      console.error('Chart: Error processing chart data:', error);
      return {
        safeSeries: [{ data: [] }],
        safeOptions: { chart: { type: type || 'line' } },
        hasValidData: false,
      };
    }
  };

  const { safeSeries, safeOptions, hasValidData } = createSafeChartData();

  return (
    <ChartRoot
      dir="ltr"
      className={mergeClasses([chartClasses.root, className])}
      sx={sx}
      {...other}
    >
      {isClient ? (
        <Suspense fallback={renderFallback()}>
          {hasValidData ? (
            <ChartErrorBoundary>
              <SafeApexChart
                type={type}
                series={safeSeries}
                options={safeOptions}
                width="100%"
                height="100%"
              />
            </ChartErrorBoundary>
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
              }}
            >
              Sin datos para mostrar
            </div>
          )}
        </Suspense>
      ) : (
        renderFallback()
      )}
    </ChartRoot>
  );
}

// ----------------------------------------------------------------------

const ChartRoot = styled('div')(({ theme }) => ({
  width: '100%',
  flexShrink: 0,
  position: 'relative',
  borderRadius: Number(theme.shape.borderRadius) * 1.5,
}));
