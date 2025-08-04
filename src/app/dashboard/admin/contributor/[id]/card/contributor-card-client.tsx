'use client';

import { useState, useEffect } from 'react';

import { getCardContributorById } from 'src/providers/supabase/contributor-provider';

import { LoadingScreen } from 'src/components/loading-screen';

import { ContributorCardView } from 'src/sections/contributor/view';

type Props = {
  id: string;
};

export function ContributorCardClient({ id }: Props) {
  const [carnetData, setCarnetData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getCardContributorById(Number(id));
        setCarnetData(data);
      } catch (err) {
        console.error('error', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <LoadingScreen />;

  return <ContributorCardView carnetData={carnetData} />;
}
