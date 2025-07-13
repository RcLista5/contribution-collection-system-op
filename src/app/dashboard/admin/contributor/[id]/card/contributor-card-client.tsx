'use client';

import { useState, useEffect } from 'react';

import { getCardContributorById } from 'src/providers/supabase/contributor-provider';

import { ContributorCardView } from 'src/sections/contributor/view';

type Props = {
  id: string;
};

export function ContributorCardClient({ id }: Props) {
  //const contributorData = useSelector((state: RootState) => state.contributor.contributorData);
  // const contributor = await getCardContributorById(Number(id));
  const [contributor, setContributor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getCardContributorById(Number(id));
        setContributor(data);
      } catch (err) {
        console.log('error', err);
        // Maneja el error si lo necesitas
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <div>Cargando...</div>;
  return <ContributorCardView contributor={contributor} />;
}
