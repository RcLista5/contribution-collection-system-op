import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { SupabaseVerifyEmailView } from 'src/auth/view/supabase/supabase-verify-email';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Cuenta verificada - ${CONFIG.appName}` };

export default function Page() {
  return <SupabaseVerifyEmailView />;
}
