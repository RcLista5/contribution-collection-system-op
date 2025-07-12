import axios, { endpoints } from 'src/lib/axios';

// ----------------------------------------------------------------------

export async function getContributors() {
  const res = await axios.get(endpoints.contributor.list);
  console.log('getContributors:', res);
  return res.data;
}

// ----------------------------------------------------------------------

export async function getContributor(id: string) {
  console.log('getContributor');
  const URL = id ? `${endpoints.contributor.details}?productId=${id}` : '';

  const res = await axios.get(URL);

  return res.data;
}
