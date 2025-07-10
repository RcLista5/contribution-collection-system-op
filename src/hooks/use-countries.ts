import type { ICountry } from 'src/types/countries';

import { useState, useEffect } from 'react';

import { getCountries } from 'src/_mock/_countries';

export const useCountries = () => {
  const [countries, setCountries] = useState<ICountry[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const response = await getCountries();
      setCountries(response);
    };
    fetch();
  }, []);

  return countries;
};
