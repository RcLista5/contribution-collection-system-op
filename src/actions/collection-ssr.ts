import axios, { endpoints } from 'src/lib/axios';

// ----------------------------------------------------------------------

export async function getCollections() {

  const res = await axios.get(endpoints.collection.list);
  console.log("getCollections:",res)
  return res.data;
}

// ----------------------------------------------------------------------

export async function getCollection(id: string) {
  console.log("getCollection");
  const URL = id ? `${endpoints.collection.details}?productId=${id}` : '';

  const res = await axios.get(URL);

  return res.data;
}
