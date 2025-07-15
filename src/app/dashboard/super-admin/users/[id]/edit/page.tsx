import type { Metadata } from 'next';
import type { IContributorItem } from 'src/types/contributor';

import { CONFIG } from 'src/global-config';
import axios, { endpoints } from 'src/lib/axios';
import { getContributor } from 'src/actions/contributor-ssr';

import { useCollections } from 'src/hooks/use-collections';

import { ContributorEditClient } from './contribution-edit-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor edit | Dashboard - ${CONFIG.appName}` };

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page() {
  return <ContributorEditClient />;
}

// ----------------------------------------------------------------------
