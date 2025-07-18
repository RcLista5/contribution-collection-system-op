import axios, { endpoints } from 'src/lib/axios';

// ----------------------------------------------------------------------

export async function getCollections() {
  const res = await axios.get(endpoints.collection.list);
  return res.data;
}

// ----------------------------------------------------------------------

export async function getCollection(id: string) {
  const URL = id ? `${endpoints.collection.details}?productId=${id}` : '';

  const res = await axios.get(URL);

  return res.data;
}
