import axios from 'axios';

const API_BASE = "http://www.raydelto.org/agenda.php";

export async function getContacts() {
  // The endpoint returns a JSON array of contacts.
  const res = await axios.get(API_BASE);
  return res.data;
}

export async function createContact(contact) {
  // Some public test endpoints expect form data. We'll try JSON and fallback to form-urlencoded.
  try {
    await axios.post(API_BASE, contact, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    const params = new URLSearchParams();
    Object.keys(contact).forEach(k => params.append(k, contact[k]));
    await axios.post(API_BASE, params);
  }
}

export async function deleteContact(id) {
  // This public endpoint may not support delete; attempt POST with _method=delete or ignore.
  try {
    await axios.post(API_BASE, { id });
  } catch (err) {
    console.warn('Delete may not be supported by the test API', err);
  }
}
