import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorCardClient } from './contributor-card-client';

export const metadata: Metadata = { title: `Generar carnet | Dashboard - ${CONFIG.appName}` };

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <ContributorCardClient id={id} />;
}
