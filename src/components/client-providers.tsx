'use client';

import type { ReactNode } from 'react';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import { LocalizationProvider } from 'src/locales';
import { themeConfig, ThemeProvider } from 'src/theme';
import { ReactQueryProvider } from 'src/lib/react-query-provider';

import { ProgressBar } from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { SettingsDrawer, defaultSettings } from 'src/components/settings';

// type ClientProvidersProps = {
//   children: ReactNode;
// };

type Props = {
  children: ReactNode;
};

export function ClientProviders({ children }: Props) {
  return (
    <AppRouterCacheProvider options={{ key: 'css' }}>
      <ThemeProvider
        modeStorageKey={themeConfig.modeStorageKey}
        defaultMode={themeConfig.defaultMode}
      >
        <MotionLazy>
          <ProgressBar />
          <SettingsDrawer defaultSettings={defaultSettings} />
          <LocalizationProvider>
            <ReactQueryProvider>{children}</ReactQueryProvider>
          </LocalizationProvider>
        </MotionLazy>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
