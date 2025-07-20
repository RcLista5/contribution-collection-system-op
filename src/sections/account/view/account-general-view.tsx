'use client';

import { AccountGeneral } from '../account-general';

// ----------------------------------------------------------------------

type AccountGeneralViewProps = {
  user: any; // Replace 'any' with the actual user type if available
};

export function AccountGeneralView({ user }: AccountGeneralViewProps) {
  return <AccountGeneral user={user} />;
}
